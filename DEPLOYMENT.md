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

The source checks cover the generated HTML pages and internal references, seven project cards, filtering, theme persistence, mobile-menu logic, keyboard dismissal, email copying, and printing. These checks do not replace visual browser review at mobile and desktop widths.

No CV PDFs are published. The generator excludes PDFs from the deployed assets.

## External links

External Drive notes keep their current permissions. The Startup Radar links point to its own public Vercel deployment and GitHub repository. That app is deployed separately; this portfolio does not host its code or backend. The portfolio has no backend feature that needs an alternative host.

## CV policy

CVs are tailored and supplied separately for each application. There is no CV download or resume page on the public site. Earlier Git commits may retain previously published files; removing the current files does not rewrite repository history.
