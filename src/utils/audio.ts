class SoundController {
  private muted: boolean = true;

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return true;
  }

  public playCorrect() {
    // Sound disabled by user request
  }

  public playIncorrect() {
    // Sound disabled by user request
  }

  public playStreakMilestone() {
    // Sound disabled by user request
  }
}

export const soundManager = new SoundController();
