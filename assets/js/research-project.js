(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.theme');
  theme.hidden = false;
  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  theme.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    try { localStorage.setItem('research-theme', root.dataset.theme); } catch (error) {}
  });

  const nav = document.querySelector('.topbar nav');
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));
  let active = -1;
  function updateNav() {
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 104) current = i;
    });
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 3) current = links.length - 1;
    if (active === current) return;
    if (active >= 0) links[active].removeAttribute('aria-current');
    active = current;
    const link = links[active];
    link.setAttribute('aria-current', 'location');
    if (nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft += link.getBoundingClientRect().left - nav.getBoundingClientRect().left
        - (nav.clientWidth - link.offsetWidth) / 2;
    }
  }
  window.addEventListener('scroll', updateNav, {passive: true});
  window.addEventListener('resize', updateNav);
  updateNav();

  const copy = document.querySelector('.copy');
  const citation = document.getElementById('citation');
  let reset;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      copy.textContent = 'Copied';
    } catch (error) {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = 'Selected for copying';
    }
    clearTimeout(reset);
    reset = setTimeout(() => { copy.textContent = 'Copy BibTeX'; }, 2400);
  });

  document.querySelectorAll('.table-wrap').forEach(wrap => {
    wrap.tabIndex = 0;
    if (!wrap.hasAttribute('aria-label')) {
      wrap.setAttribute('role', 'region');
      wrap.setAttribute('aria-label', wrap.querySelector('caption')?.textContent || 'Results');
    }
  });

  const dialog = document.querySelector('dialog');
  if (typeof dialog.showModal !== 'function') return;
  const frame = dialog.querySelector('.figure-scroll');
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => frame.replaceChildren());
  document.querySelectorAll('figure .plate > img').forEach(image => {
    const zoom = document.createElement('button');
    zoom.type = 'button';
    zoom.setAttribute('aria-label', 'Enlarge figure. ' + image.alt);
    zoom.title = 'Enlarge figure';
    image.replaceWith(zoom);
    zoom.appendChild(image);
    zoom.addEventListener('click', () => {
      const enlarged = image.cloneNode();
      enlarged.loading = 'eager';
      frame.replaceChildren(enlarged);
      dialog.showModal();
      frame.scrollLeft = frame.scrollTop = 0;
    });
  });
})();
