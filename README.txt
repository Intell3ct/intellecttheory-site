INTELLECT THEORY — the site (intellecttheory.com)
=====================================================

This repo is the source for intellecttheory.com. The Cloudflare Pages
project is named "ricoramos" (an old name that stuck) and the same
build also serves ricoramos.com. intellecttheory.com is the canonical
domain — every canonical URL, og:url and sitemap entry points there,
always extensionless (no .html).

WHAT'S INSIDE
  index.html          The homepage. Post cards live here.
  content/posts/      Newer posts as Markdown; the build renders them.
  posts/              Older posts as finished HTML pages.
                      _template.html is the blank for a new HTML post.
  css/styles.css      All styling. Colors/fonts at the top under
                      "VIBE CONTROL".
  js/                 Site scripts (main.js, logo-zoom.js, the
                      listening graph, search).
  images/             Photos and graphics.
  _headers            Security headers (CSP, HSTS, X-Frame-Options,
                      Permissions-Policy, nosniff, Referrer-Policy),
                      cache rules, and the /card noindex tag.
  _redirects          URL redirects (e.g. /about -> /).
  build/build.js      The build. `npm run build` assembles dist/.
  dist/               Build output. NOT committed; Cloudflare builds
                      it fresh from this source on every push.

HOW TO PUBLISH (the only supported route)
  1. Edit the source files here.
  2. Run `npm run build` locally if you want to preview dist/.
  3. Commit and push to GitHub (Intell3ct/intellecttheory-site, main).
  4. Cloudflare Pages builds and deploys automatically.
  5. After the deploy lands, run the header guard:
       node build/check-headers.mjs
     It fails loudly if the live site is missing any security header.

  NEVER deploy this site by direct upload (wrangler, dashboard upload,
  or a zip of dist/). Direct uploads in Dec 2026 silently left
  _headers and _redirects out of the artifact: the site looked fine
  and every smoke check passed while the CSP, HSTS and frame
  protection were gone for days (securityheaders.com grade D).
  GitHub-push deploys are the route that carries those files.

HOW TO ADD A POST
  New posts are Markdown in content/posts/ (front matter: title,
  date, tag, description). The build renders the page, splices its
  card into the homepage, and adds it to the sitemap, archive and
  search index automatically.
  Older posts are standalone HTML in posts/; to add one of those,
  copy posts/_template.html, and add its card to index.html by hand
  (copy a full CARD START..CARD END block, newest on top) plus a
  sitemap.xml entry.
  TIP: after editing css/styles.css or any js file, bump the ?v=
  number where that file is linked (?v=122 to ?v=123...). It defeats
  stale caching so visitors see the new version right away.

SEO (always applied): unique <title> and meta description per page,
canonical + Open Graph + Twitter Card tags pointing at
https://intellecttheory.com, extensionless URLs everywhere.
robots.txt and sitemap.xml live in the site root.

COMMENTS (Thoughts posts only): comments run on a Cloudflare Worker
("intellecttheory-comments") + KV namespace ("blog-comments") with
Turnstile bot protection. Readers need no account. Moderate at
/admin.html with the admin token (stored in the Worker's
ADMIN_TOKEN secret).

Updated Dec 6, 2026. This file previously described the old
ricoramos.com personal blog and a cPanel upload flow; both are gone.
