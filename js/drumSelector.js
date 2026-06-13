/* ════════════════════════════════════════════
   MODULE: DrumSelector
   Кнопки выбора количества барабанов (1–6).
════════════════════════════════════════════ */
window.DrumSelector = (() => {
  const btns = document.querySelectorAll('.drum-btn');

  /**
   * @param {number}   defaultN активная кнопка по умолчанию
   * @param {Function} onChange колбэк (n) при смене выбора
   */
  function init(defaultN, onChange) {
    btns.forEach(b => b.classList.toggle('active', +b.dataset.n === defaultN));

    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      onChange(+b.dataset.n);
    }));
  }

  return { init };
})();
