document.addEventListener('mouseup', () => {
  const selection = window.getSelection()?.toString().trim();

  if (!selection) return;

  chrome.runtime.sendMessage({ type: 'selection', text: selection });
});
