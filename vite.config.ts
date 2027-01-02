import react from '@vitejs/plugin-react';
import { defineConfig, runnerImport, type Plugin } from 'vite';
import { projectPath } from './src/projectPath.ts';
import type { Project } from './src/types';

function escapeHtml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

/** Replaces text that must be there, so a change to index.html can't silently break the pages. */
function replace(html: string, pattern: RegExp, value: string) {
  if (!pattern.test(html)) throw new Error(`index.html has nothing that matches ${pattern}`);
  return html.replace(pattern, (_, before: string, after: string) => before + escapeHtml(value) + after);
}

/**
 * Writes an HTML file for each project, with its own title and description.
 * GitHub Pages only serves files that exist, so links to a project need one.
 */
function projectPages(): Plugin {
  return {
    name: 'project-pages',
    apply: 'build',
    // Runs after Vite has added index.html to the bundle.
    enforce: 'post',
    async generateBundle(_, bundle) {
      const { module } = await runnerImport<{ projects: Project[] }>('./src/data/projects.ts');
      const index = bundle['index.html'];
      if (index?.type !== 'asset') throw new Error('The build has no index.html');
      const home = String(index.source);

      for (const { id, title, summary } of module.projects) {
        const pageTitle = `${title} | Russell Cape`;
        let html = replace(home, /(<title>)[^<]*(<\/title>)/, pageTitle);
        html = replace(html, /(<meta property="og:title" content=")[^"]*(")/, pageTitle);
        html = replace(html, /(<meta name="description" content=")[^"]*(")/, summary);
        html = replace(html, /(<meta property="og:description" content=")[^"]*(")/, summary);

        this.emitFile({ type: 'asset', fileName: `${projectPath(id).slice(1)}index.html`, source: html });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), projectPages()],
});
