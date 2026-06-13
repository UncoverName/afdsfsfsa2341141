/* ════════════════════════════════════════════
   MODULE: Reels
   Построение барабанов, вращение, чтение результата.
   Зависит от: CONFIG, ITEMS, Utils.
════════════════════════════════════════════ */
window.Reels = (() => {
  const root = document.getElementById('reels-row');

  /** Создаёт DOM-полоску одного барабана со случайной стартовой позицией. */
  function _makeStrip(index) {
    const strip = document.createElement('div');
    strip.className     = 'reel-strip';
    strip.dataset.strip = index;

    Utils.bigList(ITEMS, CONFIG.stripRepeats).forEach(txt => {
      const cell = document.createElement('div');
      cell.className   = 'reel-cell';
      cell.textContent = txt;
      strip.appendChild(cell);
    });

    const mid = Math.floor(CONFIG.stripRepeats / 2);
    const idx = mid * ITEMS.length + Utils.randInt(0, ITEMS.length - 1);
    strip.style.transform = `translateY(${-(idx * CONFIG.cellH) + CONFIG.cellH}px)`;
    return strip;
  }

  /** Перестраивает витрину под n барабанов. */
  function build(n) {
    root.innerHTML = '';
    for (let i = 0; i < n; i++) {
      const wrap = document.createElement('div');
      wrap.className = 'reel-wrap reel-appear';
      wrap.style.cssText = `opacity:0;animation-delay:${i * 40}ms;animation-fill-mode:forwards`;
      wrap.appendChild(_makeStrip(i));
      root.appendChild(wrap);
    }
  }

  function _strip(i) { return root.querySelectorAll('[data-strip]')[i]; }
  function count()   { return root.querySelectorAll('[data-strip]').length; }

  /** Индекс ячейки, оказавшейся по центру окна. */
  function _centerIdx(strip) {
    return Math.round((-Utils.getTranslateY(strip) + CONFIG.cellH) / CONFIG.cellH);
  }

  /** Текст, выпавший на барабане i. */
  function getResultAt(i) {
    const s = _strip(i);
    return s?.querySelectorAll('.reel-cell')[_centerIdx(s)]?.textContent ?? '—';
  }

  /** Подсвечивает центральную (выпавшую) ячейку. */
  function _highlightCenter(strip) {
    strip.querySelectorAll('.reel-cell').forEach(el => {
      el.style.color = '';
      el.style.textShadow = '';
    });
    const el = strip.querySelectorAll('.reel-cell')[_centerIdx(strip)];
    if (el) {
      el.style.color      = '#fff';
      el.style.textShadow = '0 0 16px rgba(220,220,255,0.65)';
    }
  }

  /**
   * Крутит барабан idx, останавливая его на finalItemIdx.
   * @param {number}   idx          индекс барабана
   * @param {number}   finalItemIdx индекс элемента из ITEMS
   * @param {number}   stopDelay    мс — общая длительность кручения
   * @param {Function} onStop       колбэк после остановки (опционально)
   */
  function spin(idx, finalItemIdx, stopDelay, onStop) {
    const strip = _strip(idx);
    if (!strip) return;

    const curY    = Utils.getTranslateY(strip);
    const mid     = Math.floor(CONFIG.stripRepeats / 2);
    const targetY = -((mid * ITEMS.length + finalItemIdx) * CONFIG.cellH) + CONFIG.cellH;
    const laps    = Utils.randInt(CONFIG.spinLapsMin, CONFIG.spinLapsMax);
    const fastY   = curY - laps * ITEMS.length * CONFIG.cellH;
    const fastDur = stopDelay * CONFIG.spinFastRatio;
    const slowDur = stopDelay * CONFIG.spinSlowRatio;

    // Фаза 1 — быстрое линейное прокручивание с размытием
    strip.style.filter     = 'blur(3.5px)';
    strip.style.transition = `transform ${fastDur / 1000}s linear`;
    strip.style.transform  = `translateY(${fastY}px)`;

    // Фаза 2 — упругая остановка
    setTimeout(() => {
      strip.style.filter     = 'blur(0px)';
      strip.style.transition = `transform ${slowDur / 1000}s cubic-bezier(0.18, 1.45, 0.38, 1)`;
      strip.style.transform  = `translateY(${targetY}px)`;
      setTimeout(() => {
        _highlightCenter(strip);
        onStop?.();
      }, slowDur + 80);
    }, fastDur);
  }

  return { build, count, spin, getResultAt };
})();
