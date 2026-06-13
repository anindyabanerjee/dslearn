import { Link } from 'react-router-dom';
import CodeBlock from '../components/shared/CodeBlock';

/* ════════════════════════════════════════════════════════════════════
   CODE SNIPPETS — displayed inside tutorial sections
   ════════════════════════════════════════════════════════════════════ */

const jsxBasicsCode = `// JSX looks like HTML but it's JavaScript
// It gets compiled to React.createElement() calls

// This JSX:
<h1 className="title">Hello, {userName}!</h1>

// Becomes this JavaScript:
React.createElement('h1', { className: 'title' }, 'Hello, ', userName, '!');

// Key differences from HTML:
//   class    → className   (class is reserved in JS)
//   for      → htmlFor     (for is reserved in JS)
//   onclick  → onClick     (camelCase event handlers)
//   <br>     → <br />      (all tags must be closed)
//   style="" → style={{}}  (object, not string)`;

const componentCode = `// A React component is just a function that returns JSX
// The function name MUST start with a capital letter

export default function Footer() {
  return (
    <footer>
      <p>DSLearn — Interactive Data Structures & Algorithms</p>
    </footer>
  );
}

// Used in other components like an HTML tag:
//   <Footer />`;

const propsCode = `// Props are inputs passed to a component — like function arguments
// They flow ONE direction: parent → child (never upward)

// Parent passes props:
<SectionHeader
  title="Quick Sort"
  subtitle="An efficient sorting algorithm"
  bgClass="qs-bg"
  backTo="/"
  backLabel="Back to Home"
/>

// Child receives and uses them:
export default function SectionHeader({ title, subtitle, bgClass, backTo, backLabel }) {
  return (
    <div className={\`section-header \${bgClass || ''}\`}>
      <Link to={backTo} className="back-link">← {backLabel}</Link>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}
// File: src/components/layout/SectionHeader.jsx`;

const propsChildrenCode = `// Components can also receive children — the content between tags

// VisualizationControls receives callback functions as props:
<VisualizationControls
  onStep={step}           // function to call when Step is clicked
  onReset={() => reset()}  // function to call when Reset is clicked
  onTogglePlay={togglePlay}
  playing={playing}        // boolean — is auto-play active?
  onShuffle={shuffle}      // optional — only QuickSort has this
/>

// Inside the component, props control what renders:
export default function VisualizationControls({ onStep, onReset, onTogglePlay, playing, onShuffle }) {
  return (
    <div className="viz-controls">
      <button onClick={onReset}>Reset</button>
      <button onClick={onStep}>Step</button>
      <button onClick={onTogglePlay}>
        {playing ? 'Pause' : 'Auto Play'}  {/* conditional rendering */}
      </button>
      {onShuffle && (                       {/* only render if prop exists */}
        <button onClick={onShuffle}>Shuffle</button>
      )}
    </div>
  );
}
// File: src/components/visualizations/VisualizationControls.jsx`;

const useStateCode = `import { useState } from 'react';

export default function ProblemCard({ problem, num, tierColor }) {
  // useState returns [currentValue, setterFunction]
  // When the setter is called, React re-renders the component

  const [expanded, setExpanded] = useState(false);       // initially collapsed
  const [activeTab, setActiveTab] = useState('problem');  // initially on Problem tab

  return (
    <div className={\`problem-card\${expanded ? ' expanded' : ''}\`}>
      {/* Clicking the header toggles expanded state */}
      <div className="problem-card-header"
           onClick={() => setExpanded(!expanded)}>
        <span className="problem-title">{problem.title}</span>
        <span className="expand-icon">▶</span>
      </div>

      {/* Body only renders when expanded is true */}
      {expanded && (
        <div className="problem-card-body">
          {/* Tab buttons update activeTab state */}
          <button onClick={() => setActiveTab('problem')}>Problem</button>
          <button onClick={() => setActiveTab('approach')}>Approach</button>
          <button onClick={() => setActiveTab('java')}>Java</button>
          <button onClick={() => setActiveTab('sandbox')}>Sandbox</button>

          {/* Only the active tab's content renders */}
          {activeTab === 'problem' && <div>...</div>}
          {activeTab === 'sandbox' && <CodingSandbox problem={problem} />}
        </div>
      )}
    </div>
  );
}
// File: src/components/problems/ProblemCard.jsx`;

const useEffectCode = `import { useEffect, useRef } from 'react';
import Prism from 'prismjs';

export default function CodeBlock({ code, language = 'java' }) {
  const codeRef = useRef(null);  // useRef creates a persistent reference to a DOM node

  // useEffect runs AFTER the component renders to the DOM
  // The dependency array [code, language] means:
  //   "Re-run this effect whenever code or language changes"
  useEffect(() => {
    if (codeRef.current) {
      // Now the <code> element exists in the DOM — safe to highlight
      Prism.highlightElement(codeRef.current);
    }
  }, [code, language]);

  // useRef attaches via the ref={} prop — React sets codeRef.current to this DOM node
  return (
    <pre className={\`language-\${language}\`}>
      <code ref={codeRef} className={\`language-\${language}\`}>
        {code}
      </code>
    </pre>
  );
}
// File: src/components/shared/CodeBlock.jsx

// WHY useEffect + useRef?
// Prism.highlightElement() needs an actual DOM node to work on.
// React renders JSX to a virtual DOM first, then updates the real DOM.
// useEffect guarantees the real DOM is ready before we call Prism.
// useRef gives us a direct handle to the specific DOM element.`;

const useEffectCleanupCode = `// useEffect can return a CLEANUP function
// React calls it before re-running the effect or when the component unmounts
// This prevents memory leaks (timers, event listeners, subscriptions)

// Example from Navbar.jsx — scroll shadow effect:
useEffect(() => {
  const handleScroll = () => {
    navbar.style.boxShadow = window.scrollY > 50
      ? '0 2px 20px rgba(0,0,0,0.4)' : 'none';
  };
  window.addEventListener('scroll', handleScroll);

  // Cleanup: remove the listener when component unmounts
  return () => window.removeEventListener('scroll', handleScroll);
}, []);  // Empty array = run once on mount, cleanup on unmount

// Example from useVisualization — auto-play interval:
useEffect(() => {
  if (playing) {
    timerRef.current = setInterval(() => {
      setStepIndex(prev => prev + 1);
    }, intervalMs);
  }
  // Cleanup: clear interval when playing changes or component unmounts
  return () => clearInterval(timerRef.current);
}, [playing, intervalMs]);`;

const useCallbackCode = `import { useCallback } from 'react';

// useCallback memoizes a function — returns the SAME function reference
// across re-renders unless its dependencies change.
// Without it, a new function is created every render, causing unnecessary
// re-renders of child components that receive it as a prop.

const runCode = useCallback(() => {
  const logs = [];
  const sandboxConsole = {
    log: (...args) => logs.push(args.map(String).join(' '))
  };
  try {
    const fullCode = HELPERS + '\\n' + code + '\\n' + problem.testCode;
    const fn = new Function('console', fullCode);
    fn(sandboxConsole);
  } catch (e) {
    logs.push('Error: ' + e.message);
  }
  setOutput(formatOutput(logs));
}, [code, problem.testCode]);
// Re-created only when 'code' or 'problem.testCode' changes
// File: src/components/problems/CodingSandbox.jsx`;

const customHookCode = `// A custom hook is a function starting with "use" that composes other hooks
// It lets you extract and REUSE stateful logic across multiple components

export default function useVisualization(computeStepsFn, initialData, intervalMs = 600) {
  // ── State ──
  const [steps, setSteps] = useState(() => computeStepsFn(initialData));
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);   // persists across renders without causing re-render

  // ── Callbacks (memoized) ──
  const step = useCallback(() => {
    setStepIndex(prev => Math.min(prev + 1, steps.length));
  }, [steps.length]);

  const reset = useCallback((newData) => {
    setSteps(computeStepsFn(newData || data));
    setStepIndex(0);
    setPlaying(false);
  }, [computeStepsFn]);

  // ── Side Effect: auto-play interval ──
  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setStepIndex(prev => {
          if (prev >= steps.length) { setPlaying(false); return prev; }
          return prev + 1;
        });
      }, intervalMs);
    }
    return () => clearInterval(timerRef.current);  // cleanup
  }, [playing, steps.length, intervalMs]);

  // ── Return public API ──
  return { steps, stepIndex, playing, step, reset, togglePlay };
}
// File: src/hooks/useVisualization.js

// USED BY: QuickSortViz, BfsViz, DfsViz, TreeTraversalViz
// Each passes a different computeStepsFn but gets the same state management`;

const conditionalCode = `// React uses JavaScript expressions for conditional rendering

// 1. && operator — render if condition is true
{onShuffle && <button onClick={onShuffle}>Shuffle</button>}

// 2. Ternary — render one of two options
<button>{playing ? 'Pause' : 'Auto Play'}</button>

// 3. Early return — render nothing
if (!tier) return <div>Tier not found</div>;

// 4. Conditional CSS classes
<div className={\`problem-card\${expanded ? ' expanded' : ''}\`}>

// 5. Conditional in map (used in TierNav.jsx):
{TIERS.map(t => {
  const isCurrent = t.key === currentTier;
  return (
    <Link
      key={t.key}
      style={{
        background: isCurrent ? t.color : 'transparent',  // filled if current
        color: isCurrent ? 'var(--bg-body)' : t.color,    // inverted colors
      }}
    >
      {t.key}
    </Link>
  );
})}
// File: src/components/problems/TierNav.jsx`;

const listRenderingCode = `// React renders lists using .map() — each item MUST have a unique key

// Rendering navigation items (from Navbar.jsx):
const navItems = [
  { to: '/', label: 'Home' },
  { to: '/quicksort', label: 'Quick Sort' },
  { to: '/graph', label: 'Graphs' },
  // ...
];

{navItems.map(({ to, label }) => (
  <li className="nav-item" key={to}>           {/* key={to} is unique */}
    <NavLink to={to}>{label}</NavLink>
  </li>
))}

// Rendering problem cards (from ProblemsTierPage.jsx):
{tierProblems.map((p, idx) => (
  <ProblemCard
    key={p.id}               {/* key={p.id} is unique */}
    problem={p}              {/* entire problem object as prop */}
    num={idx + 1}            {/* display number */}
    tierColor={tier.color}   {/* color from tier data */}
  />
))}

// Rendering SVG bars (from QuickSortViz.jsx):
{arr.map((val, idx) => (
  <g key={idx}>
    <rect x={x} y={y} width={barWidth} height={barHeight}
          fill={getColor(idx)} style={{ transition: 'all 0.3s ease' }} />
    <text x={x + barWidth/2} y={SVG_HEIGHT - 10}>{val}</text>
  </g>
))}

// WHY keys? React uses keys to track which items changed, were added,
// or removed. Without keys, React re-renders the entire list on every change.`;

const routingCode = `// React Router replaces traditional multi-page navigation
// Instead of loading new HTML files, it swaps React components instantly

// ─── App.jsx: Define routes ───
import { Routes, Route } from 'react-router-dom';

<Routes>
  <Route element={<Layout />}>           {/* Layout wraps ALL routes */}
    <Route index element={<HomePage />} />
    <Route path="quicksort" element={<QuickSortPage />} />
    <Route path="problems" element={<ProblemsHubPage />} />
    <Route path="problems/:tier" element={<ProblemsTierPage />} />
    {/*          ↑ :tier is a dynamic segment — matches any value */}
  </Route>
</Routes>

// ─── Layout.jsx: Shared wrapper ───
import { Outlet } from 'react-router-dom';

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />    {/* Whatever route matches renders here */}
      <Footer />
    </>
  );
}
// This is why Navbar and Footer appear on EVERY page
// without being imported into each page component

// ─── Navigation: Link vs NavLink ───
import { Link, NavLink } from 'react-router-dom';

// Link — simple navigation (no active state)
<Link to="/quicksort">Go to Quick Sort</Link>

// NavLink — adds "active" class when URL matches (used in Navbar)
<NavLink className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
         to="/quicksort">
  Quick Sort
</NavLink>

// ─── Reading URL params ───
import { useParams } from 'react-router-dom';

function ProblemsTierPage() {
  const { tier } = useParams();  // "/problems/aplus" → tier = "aplus"
  // Convert URL param to data key: "aplus" → "A+"
  const tierKey = TIER_PARAM_MAP[tier];
  // Filter problems for this tier
  const tierProblems = problems.filter(p => p.tier === tierKey);
}
// File: src/pages/ProblemsTierPage.jsx`;

const mainJsxCode = `// main.jsx — The very first file that runs

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Global CSS — loaded once, available everywhere
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'prismjs/themes/prism-tomorrow.css';
import './styles/style.css';
import './styles/problems.css';
import './styles/exercises.css';

import App from './App.jsx';

// createRoot: React 18+ API — creates a root to render into
// BrowserRouter: enables client-side routing throughout the app
// StrictMode: development-only checks (double-renders to find bugs)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);`;

const vizSvgCode = `// SVG in React: same as HTML SVG, but with JSX syntax
// Each SVG element is a React element — React handles DOM updates

export default function QuickSortViz() {
  // ... hook provides steps, stepIndex, etc.

  // Determine what to show based on current step
  const currentStep = steps[stepIndex - 1];
  const arr = currentStep ? currentStep.arr : initialData;

  return (
    <svg viewBox="0 0 700 320">
      {arr.map((val, idx) => {
        // Calculate position and dimensions from DATA, not DOM
        const barHeight = (val / maxVal) * MAX_BAR_HEIGHT;
        const x = PADDING + idx * (barWidth + BAR_GAP);
        const y = SVG_HEIGHT - barHeight - 30;

        // Color determined by algorithm state (pivot, comparing, sorted)
        let color = COLORS.unsorted;
        if (sortedIndices.has(idx)) color = COLORS.sorted;
        if (highlights.pivot === idx) color = COLORS.pivot;

        return (
          <g key={idx}>
            <rect
              x={x} y={y}
              width={barWidth} height={barHeight}
              rx={4} fill={color}
              style={{ transition: 'all 0.3s ease' }}  // smooth animation
            />
            <text x={x + barWidth/2} y={SVG_HEIGHT - 10}
                  textAnchor="middle" fill="#e2e8f0" fontSize={13}>
              {val}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
// File: src/components/visualizations/QuickSortViz.jsx

// KEY INSIGHT: When stepIndex changes (via step() or auto-play),
// React re-renders this component. The .map() produces new SVG
// elements with updated positions/colors. CSS transition animates
// the change smoothly. No manual DOM manipulation needed!`;

const sandboxCode = `// The CodingSandbox component: controlled textarea + code execution

export default function CodingSandbox({ problem }) {
  // ── Controlled Input ──
  // React "owns" the textarea value — every keystroke updates state,
  // which triggers a re-render with the new value
  const [code, setCode] = useState(problem.starterCode);
  const [output, setOutput] = useState('Click "Run"...');

  // ── Code Execution ──
  const runCode = useCallback(() => {
    const logs = [];

    // Custom console captures output instead of printing to DevTools
    const sandboxConsole = {
      log: (...args) => logs.push(args.map(String).join(' '))
    };

    try {
      // Concatenate: helper classes + user code + test assertions
      // HELPERS provides: ListNode, TreeNode, test() function, etc.
      const fullCode = HELPERS + '\\n' + code + '\\n' + problem.testCode;

      // new Function() creates a function from a string
      // The 'console' parameter shadows the global console
      const fn = new Function('console', fullCode);
      fn(sandboxConsole);  // execute with our custom console
    } catch (e) {
      logs.push('Error: ' + e.message);
    }

    setOutput(formatOutput(logs));  // update output state → re-render
  }, [code, problem.testCode]);

  // ── Keyboard Handling ──
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Tab') {
      e.preventDefault();           // prevent focus change
      // Insert 2 spaces at cursor position
      const start = e.target.selectionStart;
      setCode(code.substring(0, start) + '  ' + code.substring(e.target.selectionEnd));
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runCode();                    // Ctrl+Enter runs code
    }
  }, [code, runCode]);

  return (
    <div>
      <textarea
        value={code}                           // controlled by React state
        onChange={e => setCode(e.target.value)} // updates on every keystroke
        onKeyDown={handleKeyDown}
      />
      <button onClick={runCode}>Run</button>
      <button onClick={() => setCode(problem.starterCode)}>Reset</button>
      <button onClick={() => setCode(problem.solutionCode)}>Show Solution</button>

      {/* dangerouslySetInnerHTML renders HTML strings as DOM */}
      {/* Used here because output contains colored <span> tags */}
      <div dangerouslySetInnerHTML={{ __html: output }} />
    </div>
  );
}
// File: src/components/problems/CodingSandbox.jsx`;

const problemDataCode = `// src/data/problems.js — Single source of truth for all 40 problems
// Imported by ProblemsHubPage and ProblemsTierPage

const problems = [
  {
    id: 'two-sum',                     // unique identifier
    title: 'Two Sum',                  // display name
    tier: 'E',                         // difficulty tier (E/D/C/B/A/A+/S/S+)
    tags: ['Array', 'Hash Map'],       // topic tags

    // desc and approach contain HTML — rendered via dangerouslySetInnerHTML
    desc: '<p>Given an array of integers <code>nums</code>...</p>',
    approach: '<p><strong>Hash Map (O(n)):</strong> iterate and check...</p>',

    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',

    javaCode: 'class Solution {\\n    public int[] twoSum(...) {\\n    }\\n}',

    // JavaScript versions for the sandbox
    starterCode: 'function twoSum(nums, target) {\\n  // Your code here\\n}',
    solutionCode: 'function twoSum(nums, target) {\\n  const map = new Map();\\n  ...\\n}',
    testCode: 'test("Example 1", twoSum([2,7,11,15], 9), [0,1]);\\n...'
  },
  // ... 39 more problem objects
];
export default problems;`;

const dangerouslyCode = `// dangerouslySetInnerHTML: React's escape hatch for raw HTML strings
// Named "dangerously" as a reminder: injecting HTML can be an XSS risk

// SAFE here because problem descriptions are written by us (trusted data),
// not user input. The HTML contains formatting like <code>, <strong>, <ol>.

// Usage in ProblemCard.jsx:
<div className="problem-desc"
     dangerouslySetInnerHTML={{ __html: problem.desc }} />

// The {{ __html: ... }} syntax is intentionally ugly to make you think twice.
// It accepts a string of HTML and renders it as DOM nodes.

// WITHOUT dangerouslySetInnerHTML, React would show the HTML tags as text:
//   "<p><strong>Hash Map:</strong> iterate...</p>"  ← literal text on screen

// WITH dangerouslySetInnerHTML, React renders it as formatted HTML:
//   Hash Map: iterate...  ← properly formatted with bold text`;

/* ── file tree data ── */
const fileTree = [
  { path: 'src/main.jsx', desc: 'Entry point — mounts App, imports global CSS', link: null, category: 'Core' },
  { path: 'src/App.jsx', desc: 'Route definitions — maps URLs to page components', link: null, category: 'Core' },
  { path: 'src/components/layout/Layout.jsx', desc: 'Wraps routes with shared Navbar + Footer via Outlet', link: null, category: 'Layout' },
  { path: 'src/components/layout/Navbar.jsx', desc: 'NavLink active states + scroll shadow via useEffect', link: null, category: 'Layout' },
  { path: 'src/components/layout/Footer.jsx', desc: 'Shared footer — simplest component (no state/hooks)', link: null, category: 'Layout' },
  { path: 'src/components/layout/SectionHeader.jsx', desc: 'Reusable page header — receives all data via props', link: null, category: 'Layout' },
  { path: 'src/components/shared/CodeBlock.jsx', desc: 'Prism.js highlighting via useRef + useEffect', link: null, category: 'Shared' },
  { path: 'src/components/shared/CodeExplainModal.jsx', desc: 'Conditional modal — renders nothing when show=false', link: null, category: 'Shared' },
  { path: 'src/components/visualizations/VisualizationControls.jsx', desc: 'Shared buttons — receives callbacks as props', link: null, category: 'Viz' },
  { path: 'src/components/visualizations/QuickSortViz.jsx', desc: 'Declarative SVG bars + useVisualization hook', link: '/quicksort', category: 'Viz' },
  { path: 'src/components/visualizations/BfsViz.jsx', desc: 'Graph nodes/edges SVG + step-through BFS', link: '/graph', category: 'Viz' },
  { path: 'src/components/visualizations/DfsViz.jsx', desc: 'Same graph pattern but DFS with stack', link: '/graph', category: 'Viz' },
  { path: 'src/components/visualizations/TreeTraversalViz.jsx', desc: 'Select dropdown controls which traversal runs', link: '/tree', category: 'Viz' },
  { path: 'src/components/problems/ProblemCard.jsx', desc: 'useState for expanded + activeTab, renders child components', link: '/problems', category: 'Problems' },
  { path: 'src/components/problems/CodingSandbox.jsx', desc: 'Controlled textarea + new Function() execution', link: '/problems', category: 'Problems' },
  { path: 'src/components/problems/TierNav.jsx', desc: 'Maps TIERS array to Link components with conditional styles', link: '/problems', category: 'Problems' },
  { path: 'src/components/problems/TierHubCard.jsx', desc: 'Link wrapper card — maps problem list to <li> elements', link: '/problems', category: 'Problems' },
  { path: 'src/data/problems.js', desc: 'Array of 40 problem objects — single source of truth', link: null, category: 'Data' },
  { path: 'src/data/problemHelpers.js', desc: 'TIERS config, HELPERS sandbox string, utility functions', link: null, category: 'Data' },
  { path: 'src/hooks/useVisualization.js', desc: 'Custom hook: useState + useEffect + useRef + useCallback', link: null, category: 'Hooks' },
  { path: 'src/styles/style.css', desc: 'CSS custom properties define the entire theme', link: null, category: 'Styles' },
  { path: 'src/styles/problems.css', desc: 'Problem-specific component styles', link: null, category: 'Styles' },
  { path: 'src/styles/exercises.css', desc: 'Exercise page header styles', link: null, category: 'Styles' },
];

export default function TutorialPage() {
  return (
    <section className="topic-section">
      <div className="section-header" style={{ background: 'linear-gradient(135deg, rgba(46,204,113,0.12) 0%, rgba(85,239,196,0.06) 100%)', borderBottom: '3px solid var(--emerald)' }}>
        <Link to="/" className="back-link">&larr; Back to Home</Link>
        <h2 style={{ color: 'var(--emerald-light)' }}>Tutorial — How This Website Was Built</h2>
        <p>A complete guide to React concepts, component architecture, and the code behind every feature</p>
      </div>

      <div className="container">

        {/* ══════════════════════════════════════════════════
            PART 1: REACT FUNDAMENTALS
            ══════════════════════════════════════════════════ */}

        <div className="card" style={{ borderLeft: '4px solid var(--emerald)' }}>
          <h3 style={{ color: 'var(--emerald-light)' }}>Part 1 — React Fundamentals</h3>
          <p>Before diving into the architecture, let's understand the core React concepts used throughout this app. Every section includes the actual code from this website so you can see how the concepts work in practice.</p>
        </div>

        {/* ── JSX ── */}
        <div className="card">
          <h3>1. JSX — HTML Inside JavaScript</h3>
          <p>JSX is a syntax extension that lets you write HTML-like markup directly inside JavaScript. It's the foundation of every React component. JSX is <strong>not HTML</strong> — it gets compiled to <code>React.createElement()</code> calls by the build tool (Vite).</p>
          <CodeBlock code={jsxBasicsCode} language="javascript" />
          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '0.85rem 1rem', marginTop: '1rem' }}>
            <strong style={{ color: 'var(--emerald-light)' }}>Why JSX instead of HTML files?</strong>
            <p style={{ marginBottom: 0, marginTop: '0.5rem' }}>JSX keeps your UI markup and logic in the same file. When a button needs to update state on click, the <code>onClick</code> handler is right next to the button — not in a separate JS file. This makes components self-contained and easier to understand.</p>
          </div>
        </div>

        {/* ── COMPONENTS ── */}
        <div className="card">
          <h3>2. Components — Building Blocks of the UI</h3>
          <p>A React component is a <strong>JavaScript function that returns JSX</strong>. Components can be as simple as a footer or as complex as an interactive visualization. You compose them like LEGO blocks — small components combine into larger ones.</p>
          <CodeBlock code={componentCode} language="javascript" />
          <p style={{ marginTop: '1rem' }}>This is the actual <code>Footer</code> component from this website. It's the simplest possible component — no state, no hooks, no props. Just a function returning JSX.</p>

          <h4 style={{ marginTop: '1.5rem' }}>Component Composition in This App</h4>
          <div style={{ background: 'var(--bg-surface)', borderRadius: 10, padding: '1.25rem', margin: '1rem 0', fontFamily: "'Cascadia Code', monospace", fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 2, overflow: 'auto' }}>
            <div><span style={{ color: 'var(--emerald-light)' }}>{'<Layout>'}</span> — wraps every page</div>
            <div>&nbsp;&nbsp;├── <span style={{ color: '#64b5f6' }}>{'<Navbar />'}</span> — always visible</div>
            <div>&nbsp;&nbsp;├── <span style={{ color: '#ffc400' }}>{'<Outlet />'}</span> — renders the matched route:</div>
            <div>&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;├── <span style={{ color: '#ff9100' }}>{'<QuickSortPage>'}</span></div>
            <div>&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;├── <span style={{ color: '#81c784' }}>{'<SectionHeader />'}</span></div>
            <div>&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;├── <span style={{ color: '#81c784' }}>{'<QuickSortViz>'}</span></div>
            <div>&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;└── <span style={{ color: '#ab47bc' }}>{'<VisualizationControls />'}</span></div>
            <div>&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;└── <span style={{ color: '#81c784' }}>{'<CodeBlock />'}</span></div>
            <div>&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;├── <span style={{ color: '#ff9100' }}>{'<ProblemsTierPage>'}</span></div>
            <div>&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;├── <span style={{ color: '#81c784' }}>{'<TierNav />'}</span></div>
            <div>&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;└── <span style={{ color: '#81c784' }}>{'<ProblemCard>'}</span> ×5</div>
            <div>&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└── <span style={{ color: '#ab47bc' }}>{'<CodingSandbox />'}</span></div>
            <div>&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;└── ...other pages</div>
            <div>&nbsp;&nbsp;└── <span style={{ color: '#64b5f6' }}>{'<Footer />'}</span> — always visible</div>
          </div>
        </div>

        {/* ── PROPS ── */}
        <div className="card">
          <h3>3. Props — Passing Data to Components</h3>
          <p>Props (short for "properties") are how parent components pass data to children. They are <strong>read-only</strong> — a child can never modify its own props. Data flows one direction: parent → child.</p>
          <CodeBlock code={propsCode} language="javascript" />
          <h4 style={{ marginTop: '1.5rem' }}>Passing Functions as Props (Callbacks)</h4>
          <p>Props aren't just data — you can pass <strong>functions</strong> too. This is how child components communicate back to parents. The child calls the function, the parent's state updates, and React re-renders.</p>
          <CodeBlock code={propsChildrenCode} language="javascript" />
        </div>

        {/* ── useState ── */}
        <div className="card">
          <h3>4. useState — Making Components Interactive</h3>
          <p><code>useState</code> is a React Hook that adds <strong>local state</strong> to a component. When you call the setter function, React <strong>re-renders</strong> the component with the new value. This is the core mechanism that makes UIs reactive.</p>
          <CodeBlock code={useStateCode} language="javascript" />
          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '0.85rem 1rem', marginTop: '1rem' }}>
            <strong style={{ color: 'var(--emerald-light)' }}>How re-rendering works:</strong>
            <ol style={{ marginBottom: 0, marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
              <li>User clicks the header → <code>setExpanded(!expanded)</code> is called</li>
              <li>React schedules a re-render of <code>ProblemCard</code></li>
              <li>The function runs again with <code>expanded = true</code></li>
              <li>The <code>{'{expanded && ...'}</code> condition now renders the body</li>
              <li>React diffs the old and new output, updating only what changed in the DOM</li>
            </ol>
          </div>
        </div>

        {/* ── useEffect ── */}
        <div className="card">
          <h3>5. useEffect — Side Effects After Render</h3>
          <p><code>useEffect</code> runs code <strong>after</strong> the component renders to the DOM. It's used for things that can't happen during render: DOM manipulation, timers, event listeners, data fetching.</p>
          <CodeBlock code={useEffectCode} language="javascript" />
          <h4 style={{ marginTop: '1.5rem' }}>Cleanup Functions — Preventing Memory Leaks</h4>
          <p>Effects can return a <strong>cleanup function</strong> that React calls before re-running the effect or when the component is removed from the DOM (unmounts). This prevents memory leaks from dangling timers or event listeners.</p>
          <CodeBlock code={useEffectCleanupCode} language="javascript" />
          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '0.85rem 1rem', marginTop: '1rem' }}>
            <strong style={{ color: 'var(--emerald-light)' }}>Dependency Array Cheat Sheet:</strong>
            <ul style={{ marginBottom: 0, marginTop: '0.5rem' }}>
              <li><code>useEffect(fn, [a, b])</code> — runs when <code>a</code> or <code>b</code> changes</li>
              <li><code>useEffect(fn, [])</code> — runs once on mount, cleanup on unmount</li>
              <li><code>useEffect(fn)</code> — runs after every render (rarely wanted)</li>
            </ul>
          </div>
        </div>

        {/* ── useCallback ── */}
        <div className="card">
          <h3>6. useCallback — Stable Function References</h3>
          <p><code>useCallback</code> memoizes a function so it keeps the <strong>same reference</strong> across re-renders. Without it, a new function object is created every render, which can cause unnecessary re-renders of child components.</p>
          <CodeBlock code={useCallbackCode} language="javascript" />
        </div>

        {/* ── CUSTOM HOOKS ── */}
        <div className="card">
          <h3>7. Custom Hooks — Reusable Stateful Logic</h3>
          <p>A custom hook is a function starting with <code>use</code> that composes other hooks. It lets you <strong>extract and reuse</strong> stateful logic across multiple components. This app's <code>useVisualization</code> hook encapsulates 50+ lines of state management shared by all 4 visualizations.</p>
          <CodeBlock code={customHookCode} language="javascript" />
          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '0.85rem 1rem', marginTop: '1rem' }}>
            <strong style={{ color: 'var(--emerald-light)' }}>Without this hook</strong>, each visualization component would duplicate all the <code>useState</code>, <code>useRef</code>, <code>useEffect</code>, and <code>useCallback</code> calls. The hook centralizes this logic — you only need to provide the <code>computeSteps</code> function.
          </div>
        </div>

        {/* ── CONDITIONAL RENDERING ── */}
        <div className="card">
          <h3>8. Conditional Rendering — Showing/Hiding Content</h3>
          <p>React doesn't have directives like <code>v-if</code> or <code>*ngIf</code>. Instead, you use plain JavaScript expressions inside JSX. Here are all the patterns used in this app:</p>
          <CodeBlock code={conditionalCode} language="javascript" />
        </div>

        {/* ── LIST RENDERING ── */}
        <div className="card">
          <h3>9. Lists & Keys — Rendering Dynamic Data</h3>
          <p>React renders lists using JavaScript's <code>.map()</code> method. Each element <strong>must</strong> have a unique <code>key</code> prop so React can efficiently track additions, removals, and reorders.</p>
          <CodeBlock code={listRenderingCode} language="javascript" />
        </div>

        {/* ══════════════════════════════════════════════════
            PART 2: APP ARCHITECTURE
            ══════════════════════════════════════════════════ */}

        <div className="card" style={{ borderLeft: '4px solid #ff9100' }}>
          <h3 style={{ color: '#ff9100' }}>Part 2 — App Architecture</h3>
          <p>Now that you understand the React fundamentals, let's see how they come together to build this website. Each section traces the code from entry point through components.</p>
        </div>

        {/* ── ENTRY POINT ── */}
        <div className="card">
          <h3>10. Entry Point — <code>main.jsx</code></h3>
          <p>This is where the app boots. It creates a React root, wraps the app in providers, and imports all global CSS.</p>
          <CodeBlock code={mainJsxCode} language="javascript" />
        </div>

        {/* ── ROUTING ── */}
        <div className="card">
          <h3>11. Routing — Client-Side Navigation</h3>
          <p>React Router replaces traditional page navigation. Instead of the browser loading new HTML files, React <strong>swaps components instantly</strong> — no page refresh, no flicker.</p>
          <CodeBlock code={routingCode} language="javascript" />
          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '0.85rem 1rem', marginTop: '1rem' }}>
            <strong style={{ color: 'var(--emerald-light)' }}>Key benefit of dynamic routes:</strong>
            <p style={{ marginBottom: 0, marginTop: '0.5rem' }}>The 8 problem tier pages (<code>/problems/e</code> through <code>/problems/splus</code>) are all served by a <strong>single</strong> <code>ProblemsTierPage</code> component. The <code>:tier</code> URL parameter tells it which problems to display. This replaces 8 nearly-identical HTML files from the static version.</p>
          </div>
        </div>

        {/* ── PROJECT STRUCTURE ── */}
        <div className="card">
          <h3>12. Project Structure — Every File Explained</h3>
          <p>The project has 23 source files organized by responsibility. Here's the complete file tree with descriptions and which React concepts each file demonstrates:</p>
          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '1rem', overflow: 'auto' }}>
            <table className="table table-dark table-striped" style={{ fontSize: '0.85rem', marginBottom: 0 }}>
              <thead>
                <tr><th>File</th><th>Purpose</th><th>React Concepts Used</th><th>See</th></tr>
              </thead>
              <tbody>
                {fileTree.map(f => (
                  <tr key={f.path}>
                    <td><code style={{ color: 'var(--emerald-light)', fontSize: '0.78rem' }}>{f.path}</code></td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{f.desc}</td>
                    <td style={{ fontSize: '0.78rem' }}>
                      {f.category === 'Core' && <span style={{ color: '#ff9100' }}>Routes, BrowserRouter</span>}
                      {f.category === 'Layout' && <span style={{ color: '#64b5f6' }}>Props, NavLink, useEffect, Outlet</span>}
                      {f.category === 'Shared' && <span style={{ color: '#81c784' }}>useRef, useEffect, conditional rendering</span>}
                      {f.category === 'Viz' && <span style={{ color: '#ffd54f' }}>useState, useEffect, useCallback, SVG JSX, custom hook</span>}
                      {f.category === 'Problems' && <span style={{ color: '#ff7043' }}>useState, useCallback, props, .map(), dangerouslySetInnerHTML</span>}
                      {f.category === 'Data' && <span style={{ color: '#ab47bc' }}>ES modules, export/import</span>}
                      {f.category === 'Hooks' && <span style={{ color: '#55efc4' }}>useState, useRef, useEffect, useCallback</span>}
                      {f.category === 'Styles' && <span style={{ color: 'var(--text-muted)' }}>CSS custom properties</span>}
                    </td>
                    <td>{f.link ? <Link to={f.link} style={{ color: 'var(--emerald)', fontSize: '0.8rem' }}>→</Link> : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════
            PART 3: FEATURE DEEP DIVES
            ══════════════════════════════════════════════════ */}

        <div className="card" style={{ borderLeft: '4px solid #64b5f6' }}>
          <h3 style={{ color: '#64b5f6' }}>Part 3 — Feature Deep Dives</h3>
          <p>Detailed walkthroughs of the most complex features, showing how multiple React concepts combine.</p>
        </div>

        {/* ── VISUALIZATION SYSTEM ── */}
        <div className="card">
          <h3>13. Interactive Visualizations — SVG + Hooks</h3>
          <p>All four visualizations (<Link to="/quicksort">QuickSort</Link>, <Link to="/graph">BFS/DFS</Link>, <Link to="/tree">Tree Traversals</Link>) follow a <strong>three-layer architecture</strong>:</p>

          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>Pure Computation — No React Involved</h4>
                <p>A <code>computeSteps(data)</code> function runs the algorithm and records every state transition into an array of snapshots. This is <strong>pure JavaScript</strong> — it doesn't use any React APIs, making it easy to test and debug independently.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>useVisualization Hook — State Management</h4>
                <p>The custom hook wraps <code>useState</code> (step index, playing), <code>useRef</code> (timer), <code>useEffect</code> (auto-play interval), and <code>useCallback</code> (step/reset/togglePlay). Every visualization imports this same hook.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>Declarative SVG — React Renders the Graphics</h4>
                <p>The component reads the current step's data and maps it to SVG elements. When the step index changes, React re-renders only the changed elements. CSS <code>transition</code> animates the movement smoothly.</p>
              </div>
            </div>
          </div>

          <h4 style={{ marginTop: '1.5rem' }}>How SVG Works in React</h4>
          <CodeBlock code={vizSvgCode} language="javascript" />
        </div>

        {/* ── CODING SANDBOX ── */}
        <div className="card">
          <h3>14. Coding Sandbox — Controlled Input + Code Execution</h3>
          <p>The sandbox combines several React patterns: <strong>controlled textarea</strong> (useState), <strong>memoized callbacks</strong> (useCallback), <strong>keyboard handling</strong> (onKeyDown), and <strong>raw HTML rendering</strong> (dangerouslySetInnerHTML).</p>
          <CodeBlock code={sandboxCode} language="javascript" />
        </div>

        {/* ── PROBLEM DATA ── */}
        <div className="card">
          <h3>15. Problem Data Flow — From Data to UI</h3>
          <p>The 40 problems live in a single data file and flow through multiple components:</p>

          <div style={{ background: 'var(--bg-surface)', borderRadius: 10, padding: '1.25rem', margin: '1rem 0', fontFamily: "'Cascadia Code', monospace", fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 2, overflow: 'auto' }}>
            <div><span style={{ color: 'var(--emerald-light)' }}>src/data/problems.js</span> — 40 problem objects (single source of truth)</div>
            <div>&nbsp;&nbsp;│</div>
            <div>&nbsp;&nbsp;├── imported by <span style={{ color: '#ffc400' }}>ProblemsHubPage</span></div>
            <div>&nbsp;&nbsp;│&nbsp;&nbsp;&nbsp;└── groups by tier → <code>.map()</code> → <span style={{ color: '#ff9100' }}>TierHubCard</span> (props: tier, problems)</div>
            <div>&nbsp;&nbsp;│</div>
            <div>&nbsp;&nbsp;└── imported by <span style={{ color: '#ffc400' }}>ProblemsTierPage</span></div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├── reads <code>useParams().tier</code> → filters problems</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└── <code>.map()</code> → <span style={{ color: '#ff9100' }}>ProblemCard</span> (props: problem, num, tierColor)</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├── <code>useState</code>: expanded, activeTab</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├── Problem tab → <code>dangerouslySetInnerHTML</code></div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├── Java tab → <span style={{ color: '#64b5f6' }}>CodeBlock</span> (props: code, language)</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└── Sandbox tab → <span style={{ color: '#81c784' }}>CodingSandbox</span> (props: problem)</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├── <code>useState</code>: code, output</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├── <code>useCallback</code>: runCode, handleKeyDown</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└── imports <span style={{ color: 'var(--emerald-light)' }}>HELPERS</span> from problemHelpers.js</div>
          </div>

          <h4 style={{ marginTop: '1.5rem' }}>The Problem Data Format</h4>
          <CodeBlock code={problemDataCode} language="javascript" />
        </div>

        {/* ── dangerouslySetInnerHTML ── */}
        <div className="card">
          <h3>16. dangerouslySetInnerHTML — Rendering HTML Strings</h3>
          <p>Some content (problem descriptions, approach explanations) is stored as HTML strings with formatting tags. React normally escapes HTML for security, but <code>dangerouslySetInnerHTML</code> tells it to render the HTML directly.</p>
          <CodeBlock code={dangerouslyCode} language="javascript" />
        </div>

        {/* ── CSS ARCHITECTURE ── */}
        <div className="card">
          <h3>17. CSS Architecture — Theming with Custom Properties</h3>
          <p>The dark theme is built entirely with <strong>CSS custom properties</strong> (variables) defined in <code>style.css</code>. This approach means changing one variable updates the entire app's appearance.</p>
          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4>style.css — Theme Foundation</h4>
                <p>Defines <code>--bg-body</code>, <code>--bg-card</code>, <code>--emerald</code>, <code>--text-primary</code>, and topic accent colors (<code>--qs-color</code>, <code>--graph-color</code>, etc.). All Bootstrap overrides, navbar, cards, and responsive breakpoints live here.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4>problems.css — Feature-Scoped Styles</h4>
                <p>Styles for the problems feature: tier nav pills, hub cards, problem cards, tab panels, sandbox editor/output. Isolated from the main theme so they don't affect other pages.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4>Bootstrap — The Base Layer</h4>
                <p>Imported from npm in <code>main.jsx</code>. Provides the responsive grid, button classes (<code>btn btn-primary</code>), tables, and the collapsible mobile navbar. The <code>data-bs-theme="dark"</code> attribute on <code>{'<html>'}</code> activates dark mode globally.</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── SUMMARY ── */}
        <div className="card" style={{ borderLeft: '4px solid var(--emerald)' }}>
          <h3 style={{ color: 'var(--emerald-light)' }}>Summary — React Concepts by Component</h3>
          <div className="two-col">
            <div className="col-card">
              <h4>Stateless Components (Props Only)</h4>
              <ul>
                <li><code>Footer</code> — no props, no state</li>
                <li><code>SectionHeader</code> — receives title, subtitle via props</li>
                <li><code>VisualizationControls</code> — callback functions as props</li>
                <li><code>TierHubCard</code> — tier data + problems array as props</li>
                <li><code>TierNav</code> — currentTier prop for highlighting</li>
              </ul>
            </div>
            <div className="col-card">
              <h4>Stateful Components (Hooks)</h4>
              <ul>
                <li><code>ProblemCard</code> — useState (expanded, activeTab)</li>
                <li><code>CodingSandbox</code> — useState + useCallback</li>
                <li><code>QuickSortViz</code> — useVisualization custom hook</li>
                <li><code>Navbar</code> — useEffect (scroll shadow)</li>
                <li><code>CodeBlock</code> — useRef + useEffect (Prism)</li>
                <li><code>ExercisesPage</code> — useState (filter state)</li>
              </ul>
            </div>
            <div className="col-card">
              <h4>Routing Components</h4>
              <ul>
                <li><code>App</code> — Routes + Route definitions</li>
                <li><code>Layout</code> — Outlet for child routes</li>
                <li><code>Navbar</code> — NavLink with active states</li>
                <li><code>ProblemsTierPage</code> — useParams for :tier</li>
              </ul>
            </div>
            <div className="col-card">
              <h4>Data Layer</h4>
              <ul>
                <li><code>problems.js</code> — ES module export (array)</li>
                <li><code>problemHelpers.js</code> — constants + utilities</li>
                <li><code>useVisualization</code> — custom hook (reusable logic)</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="page-nav">
          <Link to="/" className="btn btn-outline-light btn-sm">&larr; Home</Link>
          <Link to="/quicksort" className="btn btn-primary btn-sm">Quick Sort &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
