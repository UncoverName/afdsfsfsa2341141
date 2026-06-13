/* ════════════════════════════════════════════
   MODULE: Modal
   Всплывающее окно с результатами раунда.
════════════════════════════════════════════ */
window.Modal = (() => {
  const overlay  = document.getElementById('modal-overlay');
  const box      = document.getElementById('modal-box');
  const list     = document.getElementById('modal-results');
  const closeBtn = document.getElementById('modal-close');
  let   _onClose = null;

  /**
   * Показывает модалку с результатами.
   * @param {string[]} results список выпавших значений
   * @param {Function} onClose колбэк при закрытии
   */
  function show(results, onClose) {
    _onClose = onClose;
    list.innerHTML = '';

    results.forEach((value, i) => {
      const li = document.createElement('li');
      li.style.cssText = 'display:flex;align-items:center;gap:12px;padding:10px 16px;' +
        'border-radius:10px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);';
      li.innerHTML = `<span class="result-slot-label">Слот&nbsp;${i + 1}</span>` +
        `<span class="result-slot-value">${value}</span>`;
      list.appendChild(li);
    });

    overlay.classList.remove('hidden');
    box.classList.remove('modal-animate');
    void box.offsetWidth; // принудительный reflow для перезапуска анимации
    box.classList.add('modal-animate');
  }

  function hide() {
    overlay.classList.add('hidden');
    _onClose?.();
  }

  closeBtn.addEventListener('click', hide);
  overlay.addEventListener('click', e => { if (e.target === overlay) hide(); });

  return { show };
})();
