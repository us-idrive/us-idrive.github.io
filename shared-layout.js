// Load the master layout from the website root, including on nested pages.
(async () => {
  const script = document.currentScript;
  const home = new URL('index.html', script.src);
  try {
    const response = await fetch(home, {cache: 'no-cache'});
    if (!response.ok) throw new Error('Master layout unavailable');
    const source = new DOMParser().parseFromString(await response.text(), 'text/html');
    for (const selector of ['#header-style', '#site-header', 'footer']) {
      const original = document.querySelector(selector);
      const shared = source.querySelector(selector);
      if (!original || !shared) continue;
      const copy = document.importNode(shared, true);
      for (const element of copy.querySelectorAll('[href], [src]')) {
        for (const attr of ['href', 'src']) {
          const value = element.getAttribute(attr);
          if (value && !value.startsWith('#')) element.setAttribute(attr, new URL(value, home).href);
        }
      }
      original.replaceWith(copy);
    }
  } catch (error) { console.warn('Using bundled layout:', error); }
})();
