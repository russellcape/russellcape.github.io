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
      sections/     parts of the page, built from the components
      hooks/        useTheme
      dev/          component labels, development only
      data/         text, jobs, skills, tools and projects
      styles/       global styles, colours and fonts
      types.ts      shared types
      App.tsx       the page layout

The page title and description are in `index.html`.
