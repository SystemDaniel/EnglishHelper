chrome.runtime.onInstalled.addListener(() => {
  console.log('EnglishHelper installed');
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === 'selection') {
    console.log('Selection received:', message.text);
    sendResponse({ ok: true });
  }
});
