/* ════════════════════════════════════════════
   UTILS
   Чистые вспомогательные функции без состояния.
════════════════════════════════════════════ */
window.Utils = {
  /** Случайное целое в диапазоне [a, b] включительно. */
  randInt(a, b) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
  },

  /** Текущее смещение translateY элемента в пикселях. */
  getTranslateY(el) {
    return new DOMMatrix(getComputedStyle(el).transform).m42;
  },

  /** Повторяет массив items n раз — для длинной полоски барабана. */
  bigList(items, n) {
    const out = [];
    for (let i = 0; i < n; i++) out.push(...items);
    return out;
  },
};
