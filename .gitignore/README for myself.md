# Fun-side-projects

Minigames or webapps made just for fun — live at [www.fun.kelvinchan.dev](https://www.fun.kelvinchan.dev).

## Adding a new side project

1. Put your project folder inside `./projects/<slug>/` (or host it anywhere with a URL).
2. Add an entry to `PROJECTS` inside [`projects.js`](./projects.js) with its `id`, `title`, `tagline`, `category`, `status` (`"live"` or `"wip"`), `url`, `accent`, and `artwork` key (or `thumbnail` image path).
3. Push to `main` — GitHub Pages serves everything statically with zero build step.
