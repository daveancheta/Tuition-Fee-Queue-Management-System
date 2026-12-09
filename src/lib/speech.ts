export function speakAnnouncement(message: string, repeatCount = 1): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return false;
  const speech = window.speechSynthesis;
  const voices = speech.getVoices();
  const voice = voices.find(item => item.lang.toLowerCase().startsWith('en-ph'))
    ?? voices.find(voice => voice.lang.toLowerCase().startsWith('en-us'))
    ?? voices.find(item => item.default)
    ?? null;
  let remaining = Math.max(1, Math.min(5, Math.floor(repeatCount)));
  speech.cancel();
  speech.resume();
  const speakNext = () => {
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.voice = voice;
    utterance.lang = voice?.lang ?? 'en-US';
    utterance.rate = 0.92;
    utterance.volume = 1;
    utterance.onend = () => {
      remaining -= 1;
      if (remaining > 0) speakNext();
    };
    speech.speak(utterance);
  };
  speakNext();
  return true;
}
