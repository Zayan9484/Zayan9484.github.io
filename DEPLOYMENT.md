# Deployment

## GitHub Pages

- Repository: `Zayan9484/Zayan9484.github.io`
- Expected website: `https://zayan9484.github.io/`
- Publishing source: **Deploy from a branch**
- Branch: `main`
- Directory: `/docs`
- HTTPS: enabled by GitHub Pages for the `github.io` domain

The `.nojekyll` file preserves the generated static output. All internal routes and asset URLs are rooted at `/`, matching this account-level Pages site. If moving to a project repository under a URL prefix, adapt the generator's internal URLs first.

## Verification before publishing

```sh
python3 build.py
python3 validate.py
node validate-interactions.mjs
```

The source checks cover 15 HTML pages, 222 internal references, seven project cards, filtering, theme persistence, mobile-menu logic, keyboard dismissal, email copying, and printing. These checks do not replace visual browser review at mobile and desktop widths.

The current CV is copied byte-for-byte from `assets/Muhammad_Zayan_CV.pdf`; the generator does not rewrite the PDF.

## External links

External Drive notes keep their current permissions. The Startup Radar link is explicitly labeled as a private prototype. Publishing this portfolio does not publish that application's data or backend. The portfolio has no backend feature that needs an alternative host.

## Updating the CV

Replace `assets/Muhammad_Zayan_CV.pdf` with the intended public CV, rebuild, check, and commit the result. Review personal and client information before committing any new file.
