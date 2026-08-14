# Capparel Corporate Wear — Static Site (GitHub Pages copy)

This is a **static HTML/CSS/JS-only** version of the site, generated from
the PHP version for GitHub Pages hosting (GitHub Pages can't run PHP).

## What's different from the cPanel version

- `.php` pages → `.html` pages, with the shared header/nav/footer baked
  directly into each file instead of using PHP `include`s.
- **The Contact, Newsletter, and Blog-comment forms will not actually send
  email here** — there's no PHP backend on GitHub Pages to process them.
  Submitting one will show an error message in the UI (the JS fails
  gracefully, no crash) rather than silently doing nothing. If you want
  working forms on this static copy too, the fix is pointing the form
  `action`s at a third-party service like Formspree or Web3Forms instead
  of `php/*.php` — ask if you'd like that wired up.
- Everything else — layout, styling, responsive behavior, the nav drawer,
  all content and images — is identical to the live cPanel site.

## The real, fully-working site

The version with working forms (emailing tafadzwa@capparelcorporatewear.com)
is the PHP version hosted on cPanel/OrangeHost. Keep using that as the
actual live site — this static copy exists for GitHub/portfolio purposes.

## Deploying to GitHub Pages

1. Push the contents of this folder to your repo (root, or a `/docs`
   folder — whichever you configure).
2. Repo → **Settings → Pages** → set **Source** to the branch/folder you
   pushed to.
3. GitHub will publish it at `https://your-username.github.io/repo-name/`.

The included `.nojekyll` file tells GitHub Pages to skip its default
Jekyll processing — without it, GitHub can render `README.md` as your
homepage instead of `index.html`, which is what caused the issue before.
