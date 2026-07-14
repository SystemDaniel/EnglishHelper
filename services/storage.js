export async function saveWord(word) {
  const result = await chrome.storage.local.get(['words']);
  const words = result.words || [];
  const nextWords = [...words, word];
  await chrome.storage.local.set({ words: nextWords });
  return nextWords;
}

export async function getWords() {
  const result = await chrome.storage.local.get(['words']);
  return result.words || [];
}
