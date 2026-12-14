(function () {
  var root = document.documentElement;
  var btn = document.getElementById('lang-btn');

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    btn.textContent = lang === 'zh' ? 'EN' : '中';
    try { localStorage.setItem('site-lang', lang); } catch (e) {}
  }

  var saved = null;
  var param = null;
  try {
    param = new URLSearchParams(location.search).get('lang');
  } catch (e) {}
  if (param === 'zh' || param === 'en') {
    saved = param;
  } else {
    try { saved = localStorage.getItem('site-lang'); } catch (e) {}
  }
  if (!saved) {
    saved = (navigator.language || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
  }
  apply(saved);

  btn.addEventListener('click', function () {
    apply(root.getAttribute('data-lang') === 'zh' ? 'en' : 'zh');
  });
})();
