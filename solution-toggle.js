(function () {
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'solution-toggle';
  btn.textContent = 'Toon oplossing';
  btn.style.cssText =
    'position:fixed;top:1rem;right:1rem;z-index:9999;' +
    'padding:0.55rem 1rem;border:0;border-radius:999px;' +
    'background:#1e2237;color:#fff;font:600 0.85rem system-ui,sans-serif;' +
    'box-shadow:0 6px 18px rgba(0,0,0,0.18);cursor:pointer;';

  var solutionLink = null;
  btn.addEventListener('click', function () {
    if (solutionLink) {
      solutionLink.remove();
      solutionLink = null;
      btn.textContent = 'Toon oplossing';
    } else {
      solutionLink = document.createElement('link');
      solutionLink.rel = 'stylesheet';
      solutionLink.href = 'style-solution.css';
      document.head.appendChild(solutionLink);
      btn.textContent = 'Toon oefening';
    }
  });

  function mount() {
    document.body.insertBefore(btn, document.body.firstChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
