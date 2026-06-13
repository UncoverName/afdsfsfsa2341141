/* ════════════════════════════════════════════
   MODULE: History
   Журнал выпавших комбинаций под кнопкой запуска.
════════════════════════════════════════════ */
window.History = (() => {
  const box   = document.getElementById('history-box');
  const empty = document.getElementById('history-empty');
  let   count   = 0;
  let   cleared = false;

  /** Добавляет новую запись наверх списка. */
  function push(results) {
    if (!cleared) {
      empty?.remove();
      cleared = true;
    }
    count++;

    const row = document.createElement('div');
    row.className = 'history-row';
    row.innerHTML = `<span class="history-num">#${count}</span>` +
      `<div class="history-slots">${
        results.map(v => `<span class="history-tag">${v}</span>`).join('')
      }</div>`;

    box.insertBefore(row, box.firstChild);
  }

  return { push };
})();
