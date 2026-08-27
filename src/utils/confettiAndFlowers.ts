import confetti from 'canvas-confetti';
import { audioSpeech } from './audioSpeech';

export function triggerCelebration(): void {
  audioSpeech.playCelebrationChime();

  try {
    confetti({
      particleCount: 75,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#dc2626', '#f59e0b', '#fbbf24', '#e11d48', '#1e3a8a', '#10b981', '#ec4899'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.7 },
        colors: ['#ef4444', '#f59e0b', '#ec4899'],
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.7 },
        colors: ['#ef4444', '#f59e0b', '#ec4899'],
      });
    }, 200);
  } catch (e) {}

  // Falling red roses and red hearts effect
  if (typeof document !== 'undefined') {
    const emojis = ['🌹', '❤️', '💖', '🌸', '💐', '💕', '✨', '🌺', '🌷', '🏵️'];
    for (let i = 0; i < 28; i++) {
      const el = document.createElement('div');
      el.className = 'animate-falling-item';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = `${Math.random() * 92 + 4}vw`;
      el.style.top = `-35px`;
      el.style.fontSize = `${Math.random() * 18 + 20}px`;
      el.style.animationDuration = `${Math.random() * 2.5 + 3.2}s`;
      el.style.animationDelay = `${Math.random() * 1.5}s`;
      document.body.appendChild(el);

      setTimeout(() => {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      }, 6000);
    }
  }
}
