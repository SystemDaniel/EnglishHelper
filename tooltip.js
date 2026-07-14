let tooltip = null;

function createTooltip() {
  tooltip = document.createElement('div');
  tooltip.id = 'englishhelper-tooltip';
  tooltip.style.position = 'fixed';
  tooltip.style.zIndex = '999999';
  tooltip.style.background = '#111827';
  tooltip.style.color = '#fff';
  tooltip.style.padding = '8px 10px';
  tooltip.style.borderRadius = '6px';
  tooltip.style.fontSize = '13px';
  tooltip.style.pointerEvents = 'none';
  tooltip.style.display = 'none';
  document.body.appendChild(tooltip);
}

function showTooltip(text, x, y) {
  if (!tooltip) createTooltip();
  tooltip.innerText = text;
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
  tooltip.style.display = 'block';
}

function hideTooltip() {
  if (tooltip) tooltip.style.display = 'none';
}

document.addEventListener('mouseup', (event) => {
  const selection = window.getSelection()?.toString().trim();
  if (!selection) {
    hideTooltip();
    return;
  }

  showTooltip(`Palabra: ${selection}`, event.clientX + 12, event.clientY + 12);
});

document.addEventListener('mousedown', hideTooltip);
