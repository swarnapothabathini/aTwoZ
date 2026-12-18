import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { StriverA2ZPage } from './pages/StriverA2ZPage';
import { InterviewPrepPage } from './pages/InterviewPrepPage';
import { VisualizerPage } from './pages/VisualizerPage';
import { CodeVisualizerPage } from './pages/CodeVisualizerPage';
import { PracticePage } from './pages/PracticePage';
import { ProgressPage } from './pages/ProgressPage';
import { NotesPage } from './pages/NotesPage';
import { ProblemPage } from './pages/ProblemPage';
import { TimeComplexityPage } from './pages/TimeComplexityPage';
import { GraphsPage } from './pages/GraphsPage';
import { TreesPage } from './pages/TreesPage';
import { DatabasePage } from './pages/DatabasePage';
import { StacksQueuesPage } from './pages/StacksQueuesPage';
import { OsPage } from './pages/OsPage';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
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
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
