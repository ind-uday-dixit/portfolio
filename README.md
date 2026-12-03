# Uday Dixit — Personal Portfolio Website

A production-ready personal portfolio website built with clean HTML5, CSS3, and modern JavaScript, designed around the concept **Technology Meets the Ocean**.

## Overview

- **Positioning**: Student-first Computer Science & Engineering portfolio highlighting Uday Dixit's academic path at Lovely Professional University alongside ~2 years of professional Merchant Navy experience.
- **Visual System**: Editorial typography (`Space Grotesk`, `Inter`, `JetBrains Mono`), light academic surfaces (`#F7F8FA`), deep navy hero/maritime sections (`#081525`), blue (`#2563EB`) and teal (`#14B8A6`) accents, plus consistent light/dark mode support.
- **Infographics & Interactivity**:
  - Scroll-triggered achievement counter animations
  - Academic journey vertical timeline with status indicators
  - Asymmetrical Technical Skills bento grid
  - Two-contract maritime experience visualization & responsibility infographics
  - Accessible expandable credential accordions
  - 4-stage personal development route infographic
  - Active section scrollspy, scroll progress indicator, and responsive mobile drawer

## Project Structure

```text
uday-dixit-portfolio/
├── index.html
├── favicon.svg
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    ├── images/
    │   └── lng-carrier.jpg
    └── icons/
        └── compass-mark.svg
```

## Replacing the Hero Portrait Placeholder

The hero portrait frame currently uses a custom `UD` architectural monogram placeholder. To replace it with a real photograph of Uday Dixit:

1. Place your portrait image in `assets/images/uday-portrait.jpg` (recommended 4:5 portrait aspect ratio, >= 800px wide).
2. In `index.html`, find the `<!-- HERO PORTRAIT PLACEHOLDER -->` comment inside `#home`, remove or hide the `.portrait-placeholder` block, and uncomment the `<img src="assets/images/uday-portrait.jpg" ...>` element.

## Deployment (GitHub Pages)

This project uses zero build tools and zero external runtime dependencies (aside from Google Fonts), making it ready to deploy directly via **GitHub Pages** from the repository root (`main` branch / `/root`).
