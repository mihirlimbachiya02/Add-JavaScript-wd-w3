# Portfolio Page

A responsive personal portfolio page built with plain HTML, CSS and JavaScript, made for the internship tasks
**Week 1: Build the Page Structure**, **Week 2: Style It with CSS** and **Week 3: Add JavaScript**.

## Preview

| Light mode | Dark mode |
|---|---|
| ![Desktop light mode](screenshots/desktop-light.png) | ![Desktop dark mode](screenshots/desktop-dark.png) |

| Form error message | Phone (375px, dark mode) |
|---|---|
| ![Email error under the field](screenshots/form-error.png) | ![Phone view in dark mode](screenshots/mobile-375-dark.png) |

## Sections

- **Header and menu:** sticky header with links to each section and the dark/light mode button.
- **About:** profile picture and a short introduction.
- **Skills:** a list of the technologies I use.
- **Projects:** three cards (eBookCreator, Vibe, Space Mission Dashboard), each with a link.
- **Contact:** form with name, email and message fields and an email check.
- **Footer:** copyright and GitHub link.

## JavaScript features (`script.js`)

- **Dark / light mode button:** sets a `data-theme` attribute on the `html` tag and CSS variables change the colours. The choice is saved in `localStorage`, and the first visit follows the computer's own setting.
- **Contact form email check:** shows an error under the email field if it is empty or not like `name@example.com`. The error disappears as soon as the email is fixed. Uses `novalidate` so the page's own message shows instead of the browser's.
- **Back to top button:** appears after scrolling down 300px and scrolls smoothly back to the top. It is a real button with an `aria-label`, so it works with a keyboard.

## Design choices

- **Colours:** indigo scheme saved as CSS variables at the top of `style.css`, so the theme can be changed in one place.
- **Font:** [Poppins](https://fonts.google.com/specimen/Poppins) from Google Fonts, with Arial as a backup.
- **Hover effects:** menu links, buttons, skill tags and project cards.
- **Accessibility:** semantic tags, alt text on every image, labels on all form fields, visible keyboard focus, and reduced motion support.

## Responsive layout

The project cards use CSS Grid.

| Screen width | Cards per row |
|---|---|
| Above 900px | 3 |
| 601px to 900px | 2 |
| 600px and below | 1 (stacked) |

## Project structure

```
portfolio/
├── index.html      page structure
├── style.css       all styling, dark theme variables and media queries
├── script.js       dark mode, form check and back to top button
├── images/         profile picture and project banners (SVG)
├── screenshots/    images used in this README
└── README.md
```

## How to run

1. Download or clone the repository.
2. Open `index.html` in a browser. No install or build step is needed.

Optional: use the **Live Server** extension in VS Code to reload the page automatically.

## Known limitations

- The contact form has no back end. It checks the email but does not send anything.
- The theme is set when `script.js` loads, so a returning dark-mode visitor may see a very short light flash.
- Project banners are simple placeholder graphics, not real screenshots.

## Author

Mihirr, [github.com/mihirlimbachiya02](https://github.com/mihirlimbachiya02)
