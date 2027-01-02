# Portfolio

React and TypeScript, built with Vite. Styled with CSS Modules and no UI library. Icons come from Lucide.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # type-checks, then writes the site to dist/
    npm run preview    # serves the built site

While `npm run dev` is running, press **L** on the page to outline and name every component.

## Structure

    src/
      components/   reusable components, each with its own CSS Module
      pages/        the home page and the project page
      sections/     parts of the page, built from the components
      hooks/        useTheme
      dev/          component labels, development only
      data/         text, jobs, skills and projects
      styles/       global styles, colours and fonts
      types.ts      shared types
      App.tsx       picks the page for the address

## Project pages

Each project in `src/data/projects.ts` gets its own page at `/projects/<id>/`. To add one, add a project to that file.

The build writes an HTML file for each page, with its own title and description, so links to it work on GitHub Pages. This is done by `projectPages` in `vite.config.ts`.

The home page's title and description are in `index.html`.
