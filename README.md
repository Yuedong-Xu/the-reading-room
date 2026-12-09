# The Reading Room

## Overview

The Reading Room is a React-based single-page application designed for
readers who want to discover classic literature, organize their reading
lists, and record their thoughts through a personal reading journal.

This project was developed for INFO6150 Web UI/UX Engineering.

## Pages

- Home: An introduction to the reading platform and featured books.
- Discover: Browse, search, and filter a collection of classic books.
- My Library: Save books, manage reading statuses, and write reading notes.
- Reading Guide: A four-week reading plan and frequently asked questions.

## Features

- Hash-based deeplinking and browser back/forward navigation
- Shared header and footer
- Accessible skiplink
- Responsive hamburger and adaptive navigation menu
- Sticky header
- Book search and genre filtering
- Personal reading list and reading status management
- Modal dialog using the native HTML dialog element
- Single-column form with JavaScript validation
- Reading journal with data collection and display
- Accessible accordion with three sections
- Alternating table row colors using CSS
- Responsive layouts
- CTA and non-CTA links and buttons

Reading lists and journal entries are stored in React state during the
current visit and are reset when the page is reloaded.

## Technologies

- React
- Vite
- JavaScript
- Semantic HTML
- CSS

No additional routing, CSS, or UI component libraries are used.

## Running the Project

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Check code with ESLint:

```bash
npm run lint
```

Build and serve the production version:

```bash
npm run build
npx serve dist
```

## Image Credits

Image sources and licensing information are listed in `licenses.txt`.

## Live Demo

[The Reading Room](https://yuedong-xu.github.io/the-reading-room/)
