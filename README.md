# Muhammad Zayan — Portfolio

Personal portfolio covering **Cloud Infrastructure, Cybersecurity, and GenAI Development**.

**Website:** [zayan9484.github.io](https://zayan9484.github.io/)

The site presents my professional experience, technical skills, eight project case studies, and technical background. It preserves the existing portfolio's content, layout, dark and light themes, and interactions.

## Featured work

| Project | Focus |
| --- | --- |
| SOC Detection Engineering | Wazuh, Suricata, Sysmon, endpoint and network telemetry |
| NOTIQ | Windows app for AI meeting and video notes and activity insights; grew out of the CueNote extension |
| Startup Radar | AI-assisted development of a startup and company discovery app, live on Vercel |
| AWS Cloud & Access Control | EC2, IAM, access boundaries, and infrastructure exercises |
| AWS Production DevOps Platform | Ongoing cloud and delivery platform project |
| Google Cloud Networking | Private VM access, VPC, IAP, and Cloud NAT |
| Enterprise Network Segmentation | VLANs, switching, routing, and access controls |
| Complaint Resolution Hub | Django complaint submission, tracking, and administration |

## Features

- Responsive pages with mobile navigation and a keyboard-accessible menu.
- Persistent dark/light theme preference.
- Project filtering by cloud, cybersecurity, application systems, and GenAI.
- Individual case-study pages and supporting project images.
- Email, LinkedIn, and GitHub contact links.

## Technology

HTML, CSS, and vanilla JavaScript provide the browser experience. A small Python generator creates the pages. There are no runtime dependencies, API keys, database, server-side endpoints, or paid hosting services required by the portfolio.

GitHub Pages serves the generated `docs/` directory over HTTPS.

## Repository structure

| Path | Purpose |
| --- | --- |
| `build.py` | Generates pages, sitemap, robots file, and Pages output |
| `content.py` | Project data and professional profile links |
| `assets/` | Source CSS, JavaScript, favicon, project images |
| `docs/` | Generated, deployable website including copied assets |
| `validate.py` | HTML, local-link, asset, and project-filter fixture checks |
| `validate-interactions.mjs` | Existing interaction regression checks using Node.js |
| `DEPLOYMENT.md` | Publishing configuration and verification notes |

## Build and check

Requires Python 3 and Node.js 22 or later. No package installation is needed.

```sh
python3 build.py
python3 validate.py
node validate-interactions.mjs
```

Edit `build.py` or `content.py` for content, and `assets/style.css` or `assets/app.js` for presentation and behavior. Run the commands above and commit both source changes and regenerated `docs/` files. GitHub Pages republishes changes pushed to `main`.

To preview on your own computer:

```sh
python3 -m http.server 8000 --directory docs
```

Then open `http://localhost:8000/`.

## Hosting scope and external resources

The portfolio itself is fully static. Contact uses email links and a clipboard button; it does not store form submissions. The Django and Startup Radar projects are case studies, not applications hosted by this repository. Startup Radar is a separate open-source app (https://github.com/Zayan9484/startup-radar) deployed on Vercel at https://startup-radar-alpha.vercel.app. Some project notes use Google Drive and are subject to their existing access permissions.

The current repository includes website assets only. CV files, withdrawn notes, internal deployment configuration, and credentials are excluded. Application-specific CVs are supplied separately. Never commit secrets or private client material.

## Contact

[GitHub](https://github.com/Zayan9484) · [LinkedIn](https://www.linkedin.com/in/muhammadzayan/) · [Email](mailto:muhammad.zayan9484@gmail.com)

Copyright © 2026 Muhammad Zayan. No additional reuse license is granted by this repository.
