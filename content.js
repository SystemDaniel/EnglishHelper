let lastWord = "";
let isExtensionEnabled = false;

// Check if extension is enabled for this domain
(async () => {
  const domain = new URL(window.location.href).hostname;
  const result = await chrome.storage.sync.get(['enabledSites']);
  const enabledSites = result.enabledSites || {};
  isExtensionEnabled = enabledSites[domain] || false;
})();

const spanishWords = new Set([
  "el","la","los","las","un","una","unos","unas","de","del","al","y","o","que","por","para","con","sin","pero","como","cuando","donde","porque","si","no","este","esta","estos","estas","eso","esa","esos","esas","mi","tu","su","nuestro","nuestra","nuestros","nuestras","yo","tu","el","ella","ellos","ellas","esto","aquello","hoy","ayer","mañana","mucho","mucha","muchos","muchas","todo","toda","todos","todas","hacer","hacer","tener","tiene","tengo","tienes","tenemos","tienen","ser","soy","eres","es","somos","son","estoy","estás","está","estamos","están","vamos","ir","ir","saber","sé","sabe","puedo","puede","quiero","quiere","puedes","puede","tambien","también","porque","entonces","desde","hasta","sobre","entre","antes","después"
]);

function isLikelyEnglishWord(word) {
  const normalized = word.toLowerCase();

  if (normalized.length < 3) {
    return false;
  }

  if (spanishWords.has(normalized)) {
    return false;
  }

  return true;
}

function getWordAtPoint(clientX, clientY) {
  const range = document.caretRangeFromPoint(clientX, clientY);
  if (!range || range.startContainer.nodeType !== Node.TEXT_NODE) {
    return null;
  }

  const textNode = range.startContainer;
  const text = textNode.textContent || "";
  const offset = range.startOffset;

  let start = offset;
  let end = offset;

  while (start > 0 && /[A-Za-z]/.test(text[start - 1])) {
    start--;
  }

  while (end < text.length && /[A-Za-z]/.test(text[end])) {
    end++;
  }

  const word = text.slice(start, end);
  if (!word || !/^[A-Za-z]+(?:['-][A-Za-z]+)*$/.test(word) || !isLikelyEnglishWord(word)) {
    return null;
  }

  return {
    word,
    x: clientX + 12,
    y: clientY + 12
  };
}

document.addEventListener("mousemove", (event) => {
  if (!isExtensionEnabled) return;
  
  const info = getWordAtPoint(event.clientX, event.clientY);

  if (!info) {
    if (lastWord) {
      window.dispatchEvent(new CustomEvent("english-helper:hide-tooltip"));
      lastWord = "";
    }
    return;
  }

  if (info.word.toLowerCase() === lastWord.toLowerCase()) {
    return;
  }

  lastWord = info.word;
  window.dispatchEvent(new CustomEvent("english-helper:hover-word", { detail: info }));
});

document.addEventListener("mouseleave", () => {
  if (lastWord) {
    window.dispatchEvent(new CustomEvent("english-helper:hide-tooltip"));
    lastWord = "";
  }
});