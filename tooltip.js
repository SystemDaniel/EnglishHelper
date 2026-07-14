let tooltip = null;

function createTooltip() {
  tooltip = document.createElement('div');
  tooltip.id = 'englishhelper-tooltip';
  document.body.appendChild(tooltip);
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showTooltip(content, x, y) {
  if (!tooltip) createTooltip();
  tooltip.innerHTML = content;
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
  tooltip.style.display = 'block';
}

function hideTooltip() {
  if (tooltip) {
    tooltip.style.display = 'none';
    tooltip.innerHTML = '';
  }
}

async function translateText(text) {
  if (!text) {
    return '';
  }

  try {
    const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|es`);
    const data = await response.json();
    
    if (data.responseStatus === 200) {
      return data.responseData.translatedText || text;
    }
    return text;
  } catch (error) {
    console.error('Translation error:', error);
    return text;
  }
}

async function lookupWord(word) {
  if (!/^[A-Za-z]+(?:['-][A-Za-z]+)*$/.test(word) || word.length < 3) {
    return null;
  }

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    const entry = data[0];
    const meaning = entry?.meanings?.[0];
    const definition = meaning?.definitions?.[0]?.definition || 'No definition found.';
    const example = meaning?.definitions?.find((item) => item.example)?.example || 'Example not available.';
    const translatedDefinition = await translateText(definition);
    const translatedExample = await translateText(example);

    return {
      word: entry?.word || word,
      definition: translatedDefinition,
      example: translatedExample
    };
  } catch (error) {
    return null;
  }
}

window.addEventListener('english-helper:hover-word', async (event) => {
  const { word, x, y } = event.detail;
  showTooltip(`<strong>${escapeHtml(word)}</strong><br><span>Loading…</span>`, x, y);

  const result = await lookupWord(word);

  if (!result) {
    showTooltip(`
      <strong>${escapeHtml(word)}</strong>
      <div>No hay definición disponible para esta palabra.</div>
    `, x, y);
    return;
  }

  showTooltip(`
    <strong>${escapeHtml(result.word)}</strong>
    <div><b>Significado:</b> ${escapeHtml(result.definition)}</div>
    <div class="example"><b>Ejemplo:</b> ${escapeHtml(result.example)}</div>
  `, x, y);
});

window.addEventListener('english-helper:hide-tooltip', hideTooltip);
