import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Problem, CategoryMode, Stats, Achievement, UserAnswerRecord } from './types';
import { generateProblem } from './utils/mathUtils';
import {
  loadStats,
  saveStats,
  loadAchievements,
  saveAchievements,
  recordAnswer,
} from './utils/storage';
import { Header } from './components/Header';
import { ModeSelector } from './components/ModeSelector';
import { ProblemView } from './components/ProblemView';
import { AnswerInput } from './components/AnswerInput';
import { FeedbackModal } from './components/FeedbackModal';
import { Scratchpad } from './components/Scratchpad';
import { ReferenceModal } from './components/ReferenceModal';
import { StatsDrawer } from './components/StatsDrawer';
import { Sparkles, Trophy, Award, RefreshCw } from 'lucide-react';

export default function App() {
  const [stats, setStats] = useState<Stats>(loadStats);
  const [achievements, setAchievements] = useState<Achievement[]>(loadAchievements);
  const [categoryMode, setCategoryMode] = useState<CategoryMode>('mix');
  const [currentProblem, setCurrentProblem] = useState<Problem>(() => generateProblem('mix'));

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);
  const [userAnswerText, setUserAnswerText] = useState<string>('');
  const [startTime, setStartTime] = useState<number>(Date.now());

  const [isScratchpadOpen, setIsScratchpadOpen] = useState(false);
  const [isReferenceOpen, setIsReferenceOpen] = useState(false);
  const [isStatsOpen, setIsStatsOpen] = useState(false);

  const [unlockedToast, setUnlockedToast] = useState<Achievement | null>(null);

  // Handle Mode Change
  const handleSelectMode = (newMode: CategoryMode) => {
    setCategoryMode(newMode);
    setCurrentProblem(generateProblem(newMode));
    setSelectedOption(null);
    setIsSubmitted(false);
    setLastAnswerCorrect(null);
    setUserAnswerText('');
    setStartTime(Date.now());
  };

  // Next Problem Trigger
  const handleNextProblem = () => {
    setCurrentProblem(generateProblem(categoryMode));
    setSelectedOption(null);
    setIsSubmitted(false);
    setLastAnswerCorrect(null);
    setUserAnswerText('');
    setStartTime(Date.now());
  };

  // Answer Submission Logic
  const handleSubmitAnswer = (answer: string) => {
    if (isSubmitted) return;

    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    const correctVal = currentProblem.slope.formatted.trim().toLowerCase();
    const userVal = answer.trim().toLowerCase();

    const isCorrect = userVal === correctVal;

    setIsSubmitted(true);
    setLastAnswerCorrect(isCorrect);
    setUserAnswerText(answer);

    const record: UserAnswerRecord = {
      id: `ans_${Date.now()}`,
      timestamp: Date.now(),
      problem: currentProblem,
      userAnswer: answer,
      isCorrect,
      timeTakenSeconds: timeTaken,
    };

    const { updatedStats, updatedAchievements, newlyUnlocked } = recordAnswer(
      stats,
      achievements,
      record,
      categoryMode
    );

    setStats(updatedStats);
    setAchievements(updatedAchievements);

    // Trigger confetti on milestone streaks (5, 10, 15, 20) or newly unlocked badges
    if (isCorrect) {
      if (
        updatedStats.currentStreak > 0 &&
        updatedStats.currentStreak % 5 === 0
      ) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      }

      if (newlyUnlocked.length > 0) {
        setUnlockedToast(newlyUnlocked[0]);
        confetti({
          particleCount: 100,
          spread: 90,
          origin: { y: 0.5 },
        });
        setTimeout(() => setUnlockedToast(null), 4000);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white pb-12 relative">
      {/* Header Bar */}
      <Header
        stats={stats}
        onOpenScratchpad={() => setIsScratchpadOpen(!isScratchpadOpen)}
        onOpenReference={() => setIsReferenceOpen(true)}
        onOpenStats={() => setIsStatsOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-4 flex flex-col items-center justify-start space-y-4">
        {/* Category Mode Selector */}
        <ModeSelector currentMode={categoryMode} onSelectMode={handleSelectMode} />

        {/* Unlocked Toast Banner */}
        {unlockedToast && (
          <div className="w-full max-w-xl bg-amber-500 text-slate-950 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-extrabold animate-in fade-in slide-in-from-top-4 duration-300">
            <Award className="w-7 h-7 text-slate-950 shrink-0 animate-bounce" />
            <div className="flex-1">
              <div className="text-xs uppercase tracking-wider text-slate-900 font-black">
                New Badge Unlocked!
              </div>
              <div className="text-base leading-tight">
                {unlockedToast.icon} {unlockedToast.title} - {unlockedToast.description}
              </div>
            </div>
          </div>
        )}

        {/* Problem Card / View */}
        <ProblemView problem={currentProblem} isSubmitted={isSubmitted} />

        {/* Answer Input Controls */}
        {!isSubmitted ? (
          <AnswerInput
            options={currentProblem.options}
            correctAnswer={currentProblem.slope}
            selectedOption={selectedOption}
            isSubmitted={isSubmitted}
            onSelectOption={(opt) => setSelectedOption(opt)}
            onSubmitAnswer={(ans) => handleSubmitAnswer(ans)}
          />
        ) : (
          <FeedbackModal
            problem={currentProblem}
            userAnswer={userAnswerText}
            isCorrect={!!lastAnswerCorrect}
            onNextProblem={handleNextProblem}
          />
        )}
      </main>

      {/* Side Docked Scratchpad */}
      <Scratchpad
        isOpen={isScratchpadOpen}
        onClose={() => setIsScratchpadOpen(false)}
        pointA={currentProblem.pointA}
        pointB={currentProblem.pointB}
      />

      <ReferenceModal
        isOpen={isReferenceOpen}
        onClose={() => setIsReferenceOpen(false)}
      />

      <StatsDrawer
        isOpen={isStatsOpen}
        onClose={() => setIsStatsOpen(false)}
        stats={stats}
        achievements={achievements}
      />
    </div>
  );
}
