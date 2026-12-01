# Independent IDrive Guides

Upload the contents of this ZIP to the root of the us-idrive.github.io repository, preserving the articles/ folder and .nojekyll. Select Settings > Pages > Deploy from a branch > main > / (root).

Edit index.html to change the shared header (#site-header), navigation, inline CSS (#header-style), or footer. Every article and the 404 page fetch the master layout when loaded. JavaScript and HTTP hosting are required; the bundled fallback is used if fetching fails. Relative header links and image sources resolve against index.html. Keep Login and Get Support as inactive placeholders unless using verified official destinations. Article bodies and SEO metadata remain independent.

style.css is the baseline stylesheet; master inline CSS takes precedence.

Sitemap: https://us-idrive.github.io/sitemap.xml

If replacing an earlier flat deployment, remove old root article files or arrange redirects separately. The new canonical URLs include /articles/.
