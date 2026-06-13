import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import QuickSortPage from './pages/QuickSortPage';
import GraphPage from './pages/GraphPage';
import TreePage from './pages/TreePage';
import ComplexityPage from './pages/ComplexityPage';
import ExercisesPage from './pages/ExercisesPage';
import ProblemsHubPage from './pages/ProblemsHubPage';
import ProblemsTierPage from './pages/ProblemsTierPage';
import TutorialPage from './pages/TutorialPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="tutorial" element={<TutorialPage />} />
        <Route path="quicksort" element={<QuickSortPage />} />
        <Route path="graph" element={<GraphPage />} />
        <Route path="tree" element={<TreePage />} />
        <Route path="complexity" element={<ComplexityPage />} />
        <Route path="exercises" element={<ExercisesPage />} />
        <Route path="problems" element={<ProblemsHubPage />} />
        <Route path="problems/:tier" element={<ProblemsTierPage />} />
      </Route>
    </Routes>
  );
}
