/* ════════════════════════════════════════════
   MODULE: Confetti
   Эффект конфетти при выпадении результата.
   Зависит от: CONFIG, Utils.
════════════════════════════════════════════ */
window.Confetti = (() => {
  const COLORS = ['#5a5a7a', '#8888a8', '#b0b0cc', '#404058', '#9090b0', '#d0d0e8'];

  function spawn() {
    for (let i = 0; i < CONFIG.confettiCount; i++) {
      const el = document.createElement('div');
      el.className = 'cf';
      Object.assign(el.style, {
        left:              Math.random() * 100 + 'vw',
        top:               '-10px',
        background:         COLORS[Utils.randInt(0, COLORS.length - 1)],
        animationDuration: (1.4 + Math.random() * 1.8) + 's',
        animationDelay:    (Math.random() * 0.5) + 's',
      });
      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }
  }

  return { spawn };
})();
