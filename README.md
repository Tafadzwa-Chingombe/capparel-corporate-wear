# Capparel Corporate Wear — Static Site

This is a **static HTML/CSS/JS-only** version of the site

## What's different from the actual version

- `.php` pages → `.html` pages, with the shared header/nav/footer baked
  directly into each file instead of using PHP `include`s.
- **The Contact, Newsletter, and Blog-comment forms will not actually send
  email here** — there's no PHP backend on GitHub Pages to process them.
  Submitting one will show an error message in the UI (the JS fails
  gracefully, no crash) rather than silently doing nothing.
  
- Everything else — layout, styling, responsive behavior, the nav drawer,
  all content and images — is identical to the live site.

## The real, fully-working site

The version with working forms (emailing tafadzwa@capparelcorporatewear.com)
is the PHP version hosted on capparelcorporatewear.com. This static copy exists for GitHub/portfolio purposes.
