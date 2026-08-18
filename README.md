# 📸 Image Gallery Project

This project was developed as part of my **internship at CodeAlpha**.  
It demonstrates a responsive **Image Gallery Web Application** built with vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies.


## Live Demo

https://afshedev10-codealpha.netlify.app/


## Features

- **Category filtering** — Toggle between All, Nature, Food, Travel, and City with a smooth fade-in animation for matching items.
- **Lightbox viewer** — Click any image to open a full-size preview with a caption, close button, and previous/next navigation.
- **Keyboard support** — Navigate the lightbox using `Escape` (close), `←` (previous), and `→` (next).
- **Filter-aware navigation** — The lightbox only cycles through the currently visible (filtered) images, not the full set.
- **Responsive grid** — Adapts from a 4-column layout on desktop down to a 2-column layout on mobile, with three breakpoints (1024px, 720px, 480px).
- **Performance-conscious image loading** — The first three images load eagerly (with the very first marked `fetchpriority="high"`) while the rest load lazily as the user scrolls.
- **Hover interactions** — Image zoom, dimming, and a sliding caption overlay on hover.

## Project Structure

```
├── index.html      # Markup: header, filter nav, gallery grid, lightbox
├── style.css        # Layout, responsive breakpoints, animations
├── script.js         # Filtering logic, lightbox rendering & navigation
└── assets/
    └── images/       # Gallery images (not included in this repo)
```

## How It Works

- Each gallery item is a `<figure>` with a `data-category` attribute used for filtering and a `data-full` attribute on the image pointing to the full-resolution source for the lightbox.
- Clicking a filter button adds/removes a `hidden` class on non-matching items and re-triggers the `show` animation on the rest.
- Opening the lightbox recalculates the list of currently visible items so navigation always stays within the active filter.
- Image and caption data for the lightbox is pulled directly from each gallery item's `img`, `.cap-title`, and `.cap-tag` elements — no duplicate data source to maintain.

## Getting Started

1. Clone the repo.
2. Add your own images to `assets/images/`, matching the filenames referenced in `index.html` (or update the paths).
3. Open `index.html` in a browser — no build step or server required (though a local dev server like VS Code Live Server is recommended for smoother loading behavior).

## Notes

- Built with plain HTML/CSS/JS to keep the focus on core web fundamentals.

> 🎓 Built as part of an internship project to practice DOM manipulation, responsive layout, and interactive UI design.
