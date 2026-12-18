import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';

const LearnPage = lazy(() => import('./pages/LearnPage').then((m) => ({ default: m.LearnPage })));
const StriverA2ZPage = lazy(() => import('./pages/StriverA2ZPage').then((m) => ({ default: m.StriverA2ZPage })));
const InterviewPrepPage = lazy(() => import('./pages/InterviewPrepPage').then((m) => ({ default: m.InterviewPrepPage })));
const VisualizerPage = lazy(() => import('./pages/VisualizerPage').then((m) => ({ default: m.VisualizerPage })));
const CodeVisualizerPage = lazy(() => import('./pages/CodeVisualizerPage').then((m) => ({ default: m.CodeVisualizerPage })));
const PracticePage = lazy(() => import('./pages/PracticePage').then((m) => ({ default: m.PracticePage })));
const ProgressPage = lazy(() => import('./pages/ProgressPage').then((m) => ({ default: m.ProgressPage })));
const NotesPage = lazy(() => import('./pages/NotesPage').then((m) => ({ default: m.NotesPage })));
const ProblemPage = lazy(() => import('./pages/ProblemPage').then((m) => ({ default: m.ProblemPage })));
const TimeComplexityPage = lazy(() => import('./pages/TimeComplexityPage').then((m) => ({ default: m.TimeComplexityPage })));
const GraphsPage = lazy(() => import('./pages/GraphsPage').then((m) => ({ default: m.GraphsPage })));
const TreesPage = lazy(() => import('./pages/TreesPage').then((m) => ({ default: m.TreesPage })));
const DatabasePage = lazy(() => import('./pages/DatabasePage').then((m) => ({ default: m.DatabasePage })));
const StacksQueuesPage = lazy(() => import('./pages/StacksQueuesPage').then((m) => ({ default: m.StacksQueuesPage })));
const OsPage = lazy(() => import('./pages/OsPage').then((m) => ({ default: m.OsPage })));
const CnPage = lazy(() => import('./pages/CnPage').then((m) => ({ default: m.CnPage })));

const PageLoader = () => (
  <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4">
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
      <span>Loading module...</span>
    </div>
  </div>
);

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/learn" element={<Navigate to="/learn/basics" replace />} />
              <Route path="/learn/:topicId" element={<LearnPage />} />
              <Route path="/time-complexity" element={<TimeComplexityPage />} />
              <Route path="/graphs" element={<GraphsPage />} />
              <Route path="/trees" element={<TreesPage />} />
              <Route path="/database" element={<DatabasePage />} />
              <Route path="/stacks-queues" element={<StacksQueuesPage />} />
              <Route path="/os" element={<OsPage />} />
              <Route path="/cn" element={<CnPage />} />
              <Route path="/striver-a2z" element={<StriverA2ZPage />} />
              <Route path="/interview-prep" element={<InterviewPrepPage />} />
              <Route path="/visualizer" element={<VisualizerPage />} />
              <Route path="/code-visualizer" element={<CodeVisualizerPage />} />
              <Route path="/practice" element={<PracticePage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/notes" element={<NotesPage />} />
              <Route path="/problem/:problemId" element={<ProblemPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
