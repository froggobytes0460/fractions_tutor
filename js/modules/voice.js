// Wraps window.speechSynthesis. Graceful no-op if unsupported.
window.TinyTutor = window.TinyTutor || {};

(function () {
  const supported = "speechSynthesis" in window;

  function speak(text) {
    if (!supported || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
  }

  function stop() {
    if (!supported) return;
    window.speechSynthesis.cancel();
  }

  window.TinyTutor.voice = { speak, stop, supported };
})();
