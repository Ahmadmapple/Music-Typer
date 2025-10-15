// Memory Matching Game Logic
(function () {
  const grid = document.getElementById('memory-grid');
  if (!grid) return;

  /**
   * Dataset: 6 categories, duplicated = 12 cards
   */
  const categories = [
    { key: 'Stambuk', label: 'Stambuk' },
    { key: 'Nama', label: 'Nama' },
    { key: 'NIM', label: 'NIM' },
    { key: 'Motto Hidup', label: 'Motto Hidup' },
    { key: 'Hobi', label: 'Hobi' },
    { key: 'KOM', label: 'KOM' },
  ];

  const cards = categories.flatMap((c) => [
    { id: c.key + '_1', value: c.key },
    { id: c.key + '_2', value: c.key },
  ]);

  // Fisher-Yates shuffle
  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const shuffled = shuffle(cards);

  // Render cards
  shuffled.forEach((card, idx) => {
    const btn = document.createElement('button');
    btn.className = 'card';
    btn.type = 'button';
    btn.setAttribute('role', 'gridcell');
    btn.setAttribute('aria-label', 'Kartu tertutup');
    btn.dataset.value = card.value;
    btn.dataset.id = card.id;
    btn.textContent = '?';
    grid.appendChild(btn);
  });

  let firstCard = null; // HTMLButtonElement | null
  let lockBoard = false;
  let matches = 0;
  let revealedInfo = false;

  const mysteryEl = document.getElementById('mystery');
  const detailsEl = document.getElementById('details');

  function revealInfoPanelOnce() {
    if (revealedInfo) return;
    revealedInfo = true;
    if (mysteryEl && detailsEl) {
      mysteryEl.classList.add('hidden');
      mysteryEl.setAttribute('aria-hidden', 'true');
      detailsEl.classList.remove('hidden');
      detailsEl.setAttribute('aria-hidden', 'false');
    }
  }

  function flipUp(btn) {
    btn.classList.add('flipped');
    btn.textContent = btn.dataset.value;
  }

  function flipDown(btn) {
    btn.classList.remove('flipped');
    btn.textContent = '?';
  }

  function markMatched(a, b) {
    a.classList.add('matched');
    b.classList.add('matched');
    a.disabled = true;
    b.disabled = true;
  }

  grid.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLButtonElement)) return;
    if (!target.classList.contains('card')) return;
    if (lockBoard) return;
    if (target.disabled) return; // already matched
    if (firstCard && firstCard === target) return;

    flipUp(target);

    if (!firstCard) {
      firstCard = target;
      return;
    }

    // compare
    const isMatch = firstCard.dataset.value === target.dataset.value;
    if (isMatch) {
      markMatched(firstCard, target);
      matches += 1;
      revealInfoPanelOnce();
      firstCard = null;
    } else {
      lockBoard = true;
      setTimeout(() => {
        flipDown(firstCard);
        flipDown(target);
        firstCard = null;
        lockBoard = false;
      }, 700);
    }
  });
})();
