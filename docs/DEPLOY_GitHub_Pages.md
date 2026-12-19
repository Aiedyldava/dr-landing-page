# Aetheris on GitHub Pages

## Publishing model

GitHub Pages serves the root of [Aiedyldava/dr-landing-page](https://github.com/Aiedyldava/dr-landing-page) on `main`. The existing `CNAME` points to `www.aetheris.id`. Keep `.nojekyll` so Pages serves the Next.js files under `_next/`. The apex domain redirects to the www host.

The Next.js source lives in `web/`. The Pages build sets `AETHERIS_PAGES=1` locally to enable a [static export](https://nextjs.org/docs/app/guides/static-exports). [The copy script](../web/scripts/pages.mjs) copies homepage files from `web/out/` into the repository root. It leaves `dr/`, `assets/` and `CNAME` alone. No hosting tokens, application secrets or server processes are required by the site. Keep all tracked files suitable for public access.

## HTTPS

Cloudflare serves the public HTTPS endpoint. Check both HTTP and HTTPS after publishing. If GitHub reports no certificate for the proxied hostname, the homepage has a browser-side fallback to open its HTTPS equivalent and preserve the path, query and fragment. This requires JavaScript. For a server-side redirect covering all routes, use a [host-specific redirect](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/) at the proxy or enable HTTPS enforcement when Pages has a certificate. Verify with `curl -I http://www.aetheris.id/` and `curl -I https://www.aetheris.id/`.

## Prepare a release

Use Node.js 22 and npm 10. From a clean, current checkout run the following.

```sh
git status --short --branch
npm --prefix web ci
npm --prefix web run pages
python3 -m http.server 4387 --bind 127.0.0.1 --protocol HTTP/1.1
```

Check [the homepage](http://127.0.0.1:4387/) in both languages, the mobile menu, all service choices, project links, motion controls, PDF and contact form. Check [the original product page](http://127.0.0.1:4387/dr/) too. A form submission opens a local email draft. Do not send a message during smoke tests.

Stage the intended source edits and the corresponding output. Review `git status`, `git diff --cached --stat` and `git diff --cached --check`. Keep hashed files from the previous release available while cached HTML can reference them. A push to `main` publishes the staged release once committed.

## Verify or recover

With GitHub CLI access, check the Pages build and HTTPS responses after pushing.

```sh
git rev-parse HEAD
git ls-remote origin refs/heads/main
gh api repos/Aiedyldava/dr-landing-page/pages/builds/latest --jq '{commit,status,error}'
curl -fsSL https://www.aetheris.id/ | cmp - index.html
curl -fsSL https://www.aetheris.id/dr/ | cmp - dr/index.html
```

If the homepage looks stale, compare the published commit first. Then check the response cache age, a fresh URL with a query parameter, and the CSS and script requests under `/_next/static/`. If a release needs to be undone, verify the last good commit and use `git revert <release-commit>` on a clean checkout. Inspect and test the result before pushing the revert to `main`. Verify the Pages build and both routes again.
