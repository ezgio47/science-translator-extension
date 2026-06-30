document.addEventListener('mouseup', () => {
  const selected = window.getSelection().toString().trim();
  if (selected.length < 20) { removeTooltip(); return; }
  showTooltip(selected);
});

document.addEventListener('mousedown', (e) => {
  const tooltip = document.getElementById('sci-translator-tooltip');
  if (tooltip && !tooltip.contains(e.target)) removeTooltip();
});

function removeTooltip() {
  document.getElementById('sci-translator-tooltip')?.remove();
}

function showTooltip(text) {
  removeTooltip();
  const sel = window.getSelection();
  const range = sel.getRangeAt(0).getBoundingClientRect();

  const tooltip = document.createElement('div');
  tooltip.id = 'sci-translator-tooltip';
  tooltip.innerHTML = `
    <div class="sci-buttons">
      <button data-level="Erkläre es wie ich 14 bin">🎒 Schüler</button>
      <button data-level="Erkläre es auf Bachelorniveau">🎓 Bachelor</button>
      <button data-level="Erkläre es präzise und fachlich korrekt">🔬 Experte</button>
    </div>
    <div class="sci-result" id="sci-result"></div>
  `;

  // Use fixed positioning so tooltip stays put when user scrolls.
  // Clamp left edge so tooltip doesn't overflow off the right side of the viewport.
  const left = Math.min(range.left, window.innerWidth - 320);
  tooltip.style.position = 'fixed';
  tooltip.style.top = `${range.bottom + 8}px`;
  tooltip.style.left = `${Math.max(0, left)}px`;
  document.body.appendChild(tooltip);

  const resultEl = tooltip.querySelector('#sci-result');
  tooltip.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => explain(text, btn.dataset.level, resultEl));
  });
}

async function explain(text, levelPrompt, resultEl) {
  resultEl.textContent = 'Lädt...';

  let response;
  try {
    response = await chrome.runtime.sendMessage({ type: 'EXPLAIN', text, levelPrompt });
  } catch (err) {
    resultEl.textContent = 'Fehler: Verbindung zum Hintergrundskript fehlgeschlagen.';
    return;
  }

  if (response?.error) {
    resultEl.textContent = `Fehler: ${response.error}`;
    return;
  }

  resultEl.textContent = response?.explanation ?? 'Keine Antwort erhalten.';
}