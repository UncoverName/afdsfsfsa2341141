/* ════════════════════════════════════════════
   APP — точка входа
   Склеивает все модули и держит состояние раунда.
   ─────────────────────────────────────────────
   Новые фичи: либо новый модуль (js/feature.js +
   <script> в index.html), либо вызов здесь.
════════════════════════════════════════════ */
window.App = (() => {
  const spinBtn  = document.getElementById('spin-btn');
  let   drumCount  = 3;
  let   isSpinning = false;

  /** Вызывается после остановки последнего барабана. */
  function _onRoundComplete() {
    const n       = Reels.count();
    const results = Array.from({ length: n }, (_, i) => Reels.getResultAt(i));

    History.push(results);

    setTimeout(() => {
      Modal.show(results, () => {
        isSpinning       = false;
        spinBtn.disabled = false;
        Reels.build(drumCount);
      });
      Confetti.spawn();
    }, CONFIG.modalDelay);
  }

  /** Запускает раунд: крутит все барабаны со stagger-остановкой. */
  function _spin() {
    if (isSpinning) return;
    isSpinning       = true;
    spinBtn.disabled = true;

    const n     = Reels.count();
    const picks = Array.from({ length: n }, () => Utils.randInt(0, ITEMS.length - 1));

    picks.forEach((pick, i) => {
      const stopDelay = CONFIG.stopBase + i * CONFIG.stopStagger;
      const isLast    = i === n - 1;
      Reels.spin(i, pick, stopDelay, isLast ? _onRoundComplete : null);
    });
  }

  function init() {
    DrumSelector.init(drumCount, n => {
      if (isSpinning) return;
      drumCount = n;
      Reels.build(n);
    });

    spinBtn.addEventListener('click', _spin);
    Reels.build(drumCount);
  }

  return { init };
})();

// Старт после полной загрузки DOM.
document.addEventListener('DOMContentLoaded', App.init);
