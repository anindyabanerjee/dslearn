# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

DSLearn is a React.js educational website teaching data structures and algorithms through interactive SVG visualizations and Java 21 code examples. Built with Vite, React Router, Bootstrap 5, and Prism.js.

## Commands

```bash
npm run dev      # Start Vite dev server (port 3001)
npm run build    # Production build to dist/
npm run preview  # Preview production build
```

## Architecture

**Routing** — React Router v6 with a shared `Layout` component wrapping all routes. The `Layout` renders `Navbar`, `<Outlet />`, and `Footer`. Routes are defined in `App.jsx`.

**Pages** (`src/pages/`) — Each route maps to a page component:
- `HomePage` — Landing page with hero cards linking to topics
- `QuickSortPage`, `GraphPage`, `TreePage` — Algorithm topic pages with explanations and interactive visualizations
- `ComplexityPage` — Static content page with inline SVG charts and code examples
- `ExercisesPage` — 30 coding exercises with client-side filtering by difficulty and topic
- `ProblemsHubPage` — Hub showing 8 difficulty tier cards linking to individual tier pages
- `ProblemsTierPage` — Dynamic route (`/problems/:tier`) rendering problems for a single tier using `useParams()`

**Visualizations** (`src/components/visualizations/`) — SVG-based algorithm animations rendered declaratively in JSX:
- `QuickSortViz` — Bar chart visualization of quicksort with step/auto-play controls
- `BfsViz` / `DfsViz` — Graph traversal visualizations showing queue/stack and visited state
- `TreeTraversalViz` — Binary tree traversal with dropdown to select inorder/preorder/postorder/level-order
- `VisualizationControls` — Shared button bar (Reset, Step, Auto Play, optionally Shuffle)

All visualizations follow the same pattern: a pure `computeSteps()` function pre-computes all algorithm states, and the `useVisualization` hook manages step index, play/pause, and interval timing.

**Problems System** (`src/components/problems/`) — 40 DSA problem tutorials organized by 8 difficulty tiers (E through S+):
- `ProblemCard` — Expandable card with 4 tabs: Problem, Approach, Java Solution, Sandbox
- `CodingSandbox` — JavaScript code editor with test runner using `new Function()` execution
- `TierNav` — Tier navigation links, `TierHubCard` — Hub page cards
- Problem data lives in `src/data/problems.js`, tier metadata in `src/data/problemHelpers.js`

**Data** (`src/data/`) — Pure data modules:
- `problems.js` — Array of 40 problem objects (desc, approach, javaCode, starterCode, solutionCode, testCode)
- `problemHelpers.js` — TIERS array, TIER_MAP, tier-to-route mappings, sandbox HELPERS string (ListNode, TreeNode, test runner)

**Hooks** (`src/hooks/`):
- `useVisualization(computeStepsFn, initialData, intervalMs)` — Manages visualization state (steps, playing, step/reset/togglePlay)

**Shared Components** (`src/components/shared/`):
- `CodeBlock` — Prism.js syntax-highlighted code block using `useEffect` + `useRef`
- `CodeExplainModal` — Modal overlay for code token explanations

**Styling** (`src/styles/`) — Global CSS files imported in `main.jsx`:
- `style.css` — Dark "Charcoal & Emerald" theme with CSS custom properties
- `problems.css` — Problem card, sandbox, tier navigation styles
- `exercises.css` — Exercise page specific styles
- Bootstrap 5.3.3 imported from npm

## Conventions

- Visualization components use declarative SVG JSX (not imperative DOM manipulation)
- Problem `desc` and `approach` fields contain HTML — rendered via `dangerouslySetInnerHTML`
- The coding sandbox injects helper classes (ListNode, TreeNode, etc.) via the HELPERS constant
- Topic accent colors are defined as CSS custom properties: `--qs-color`, `--graph-color`, `--tree-color`, `--complexity-color`
- Page navigation at the bottom of topic pages links to prev/next topics
