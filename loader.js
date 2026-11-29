/* Show the loader once per tab, on the initial page load only. */
(() => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  const bar = document.getElementById('loaderBar');
  const pct = document.getElementById('loaderPct');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  if (document.documentElement.dataset.loader === 'skip') {
    loader.classList.add('open', 'done');
    body.classList.add('ready');
    setTimeout(() => document.dispatchEvent(new Event('loader:open')), 0);
    return;
  }
  try {
    sessionStorage.setItem('portfolioLoaderShown', 'true');
  } catch (e) {}
  let progress = 0;
  let finished = false;
  const startedAt = performance.now();

  const setProgress = (p) => {
    progress = Math.max(progress, Math.min(p, 100));
    bar.style.width = progress + '%';
    pct.textContent = Math.round(progress) + '%';
  };
  const timer = setInterval(
    () => setProgress(progress + (progress < 88 ? Math.random() * 12 : 0.3)),
    90,
  );

  const reveal = () => {
    loader.classList.add('open');
    setTimeout(() => {
      body.classList.remove('is-loading');
      body.classList.add('ready');
      document.dispatchEvent(new Event('loader:open'));
    }, 250);
    setTimeout(() => loader.classList.add('done'), 900);
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    clearInterval(timer);
    setProgress(100);
    setTimeout(reveal, 120);
  };

  body.classList.add('is-loading');
  Promise.all([
    new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r))),
    document.fonts ? document.fonts.ready : null,
  ]).then(() =>
    setTimeout(finish, Math.max(0, (calm ? 0 : 500) - (performance.now() - startedAt))),
  );
  setTimeout(finish, 5000); // safety: never block the page

  // Reloads start at the top; restored pages skip the loader.
  addEventListener('pageshow', (e) => {
    if (document.documentElement.dataset.reload === 'true') {
      if (location.pathname === '/' || location.pathname.toLowerCase().endsWith('/index.html')) {
        history.replaceState(null, '', location.pathname + location.search + '#home');
      }
      setTimeout(() => {
        const scrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo(0, 0);
        document.documentElement.style.scrollBehavior = scrollBehavior;
      }, 900);
    }
    if (e.persisted) {
      loader.classList.add('open', 'done');
      body.classList.remove('is-loading');
      body.classList.add('ready');
    }
  });
})();
