import { lazy, Suspense } from 'react';
import { Layout } from './components/Layout';
import { useAppStore } from './store/useAppStore';

const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })));
const LessonsPage = lazy(() => import('./pages/LessonsPage').then((m) => ({ default: m.LessonsPage })));
const FlashcardPage = lazy(() => import('./pages/FlashcardPage').then((m) => ({ default: m.FlashcardPage })));
const WritingPage = lazy(() => import('./pages/WritingPage').then((m) => ({ default: m.WritingPage })));
const PinyinListeningPage = lazy(() =>
  import('./pages/PinyinListeningPage').then((m) => ({ default: m.PinyinListeningPage }))
);
const SpeakingPage = lazy(() => import('./pages/SpeakingPage').then((m) => ({ default: m.SpeakingPage })));
const PracticePage = lazy(() => import('./pages/PracticePage').then((m) => ({ default: m.PracticePage })));
const MockExamPage = lazy(() => import('./pages/MockExamPage').then((m) => ({ default: m.MockExamPage })));
const DictionaryPage = lazy(() => import('./pages/DictionaryPage').then((m) => ({ default: m.DictionaryPage })));
const AITutorPage = lazy(() => import('./pages/AITutorPage').then((m) => ({ default: m.AITutorPage })));
const SettingsPage = lazy(() => import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })));

function PageLoader() {
  return (
    <div className="space-y-4 py-8 max-w-4xl mx-auto animate-pulse">
      <div className="h-7 w-56 rounded-xl bg-subtle" />
      <div className="h-4 w-80 max-w-full rounded-lg bg-subtle/80" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3">
        <div className="h-32 rounded-2xl bg-subtle/70 border border-line" />
        <div className="h-32 rounded-2xl bg-subtle/70 border border-line" />
      </div>
    </div>
  );
}

export default function App() {
  const { route } = useAppStore();

  const renderPage = () => {
    switch (route) {
      case 'dashboard':
        return <Dashboard />;
      case 'lessons':
        return <LessonsPage />;
      case 'flashcards':
        return <FlashcardPage />;
      case 'writing':
        return <WritingPage />;
      case 'pinyin':
        return <PinyinListeningPage />;
      case 'speaking':
        return <SpeakingPage />;
      case 'practice':
        return <PracticePage />;
      case 'mock_exam':
        return <MockExamPage />;
      case 'dictionary':
        return <DictionaryPage />;
      case 'ai':
        return <AITutorPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>{renderPage()}</Suspense>
    </Layout>
  );
}
