(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('lang-toggle');
  var track = document.getElementById('marquee-track');
  var STORAGE_KEY = 'lang';

  function setLang(lang) {
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  // Restore saved language
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  if (saved === 'ar' || saved === 'en') setLang(saved);

  // Toggle on click
  toggle.addEventListener('click', function () {
    setLang(root.getAttribute('lang') === 'en' ? 'ar' : 'en');
  });

  // Duplicate marquee items once for a seamless loop
  if (track) {
    Array.from(track.children).forEach(function (item) {
      var clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a').forEach(function (a) { a.setAttribute('tabindex', '-1'); });
      track.appendChild(clone);
    });
  }
})();