/* Shared language selection; preference is saved only after an explicit choice. */
(function (root) {
  function selectLanguage(saved, languages, fallback) {
    if (saved === 'zh' || saved === 'en') return saved;
    const list = Array.isArray(languages) && languages.length ? languages : [fallback];
    return list.some(value => typeof value === 'string' && /^zh(?:-|$)/i.test(value)) ? 'zh' : 'en';
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { selectLanguage };
  else root.PyramidLanguage = { selectLanguage };
})(typeof globalThis !== 'undefined' ? globalThis : this);
