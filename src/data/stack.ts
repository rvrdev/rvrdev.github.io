import {
  siBootstrap, siCss, siDart, siDocker, siExpress, siFastapi, siFlutter, siGit, siGo, siHtml5, siInertia, siJavascript, siLaravel, siLinux, siMysql, siNextdotjs,
  siNginx, siPhp, siPostgresql, siPython, siReact, siRedis, siTailwindcss, siTypescript,
} from 'simple-icons'

/** What a logo needs: an SVG path on a 24×24 grid and its brand colour (hex, no #). */
interface Icon { path: string; hex: string }

/**
 * Simple Icons dropped Microsoft logos from v13, so VS Code comes from simple-icons@11.15.0
 * (visualstudiocode.svg, CC0).
 */
const vscode: Icon = {
  hex: '007ACC',
  path: 'M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z',
}

/**
 * Brand icons (Simple Icons, CC0) for the tech in `profile.skills`. A name listed there
 * must exist here, so TypeScript catches a skill that has no icon.
 */
export const stackIcons = {
  PHP: siPhp,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Dart: siDart,
  Python: siPython,
  Go: siGo,
  HTML: siHtml5,
  CSS: siCss,
  Laravel: siLaravel,
  FastAPI: siFastapi,
  'Express.js': siExpress,
  'React / React Native': siReact,
  'Inertia.js': siInertia,
  'Next.js': siNextdotjs,
  Flutter: siFlutter,
  'Tailwind CSS': siTailwindcss,
  Bootstrap: siBootstrap,
  MySQL: siMysql,
  PostgreSQL: siPostgresql,
  Redis: siRedis,
  Docker: siDocker,
  Nginx: siNginx,
  Linux: siLinux,
  Git: siGit,
  'VS Code': vscode,
} satisfies Record<string, Icon>

export type StackName = keyof typeof stackIcons
