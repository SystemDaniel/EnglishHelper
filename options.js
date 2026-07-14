document.addEventListener('DOMContentLoaded', async () => {
  const checkbox = document.getElementById('enable-tooltip');

  const data = await chrome.storage.sync.get(['enableTooltip']);
  checkbox.checked = data.enableTooltip ?? true;

  checkbox.addEventListener('change', () => {
    chrome.storage.sync.set({ enableTooltip: checkbox.checked });
  });
});
