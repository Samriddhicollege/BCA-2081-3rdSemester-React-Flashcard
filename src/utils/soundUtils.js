/**
 * soundUtils.js
 * A reusable utility for handling game audio feedback.
 */

class SoundManager {
  constructor() {
    // High-quality UI sound assets
    this.sounds = {
      flip: new Audio("https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3"),
      match: new Audio("https://assets.mixkit.co/active_storage/sfx/270/270-preview.mp3"),
      win: new Audio("https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3"),
      click: new Audio("https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3")
    };

    // Set default volumes
    Object.values(this.sounds).forEach(sound => {
      sound.volume = 0.4;
    });
  }

  play(type) {
    const sound = this.sounds[type];
    if (sound) {
      // Reset sound to start if it's already playing (allows rapid clicking)
      sound.currentTime = 0;
      sound.play().catch(error => console.warn("Audio play blocked by browser:", error));
    }
  }
}

const soundManager = new SoundManager();
export default soundManager;