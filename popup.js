document.addEventListener('DOMContentLoaded', async () => {
  const toggleBtn = document.getElementById('toggle-btn');
  const statusDiv = document.getElementById('status');

  // Get current tab's domain
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const domain = new URL(tab.url).hostname;

  // Get enabled sites from storage
  const result = await chrome.storage.sync.get(['enabledSites']);
  const enabledSites = result.enabledSites || {};
  const isEnabled = enabledSites[domain] || false;

  // Update UI
  updateUI(isEnabled);

  // Toggle button click
  toggleBtn.addEventListener('click', async () => {
    enabledSites[domain] = !enabledSites[domain];
    await chrome.storage.sync.set({ enabledSites });
    updateUI(enabledSites[domain]);
  });

  function updateUI(enabled) {
    if (enabled) {
      statusDiv.textContent = '✓ Habilitado en este sitio';
      statusDiv.style.color = '#10b981';
      toggleBtn.textContent = 'Deshabilitar en este sitio';
    } else {
      statusDiv.textContent = '✗ Deshabilitado en este sitio';
      statusDiv.style.color = '#ef4444';
      toggleBtn.textContent = 'Habilitar en este sitio';
    }
  }
});
