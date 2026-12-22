import { Layout } from './components/Layout';
import { useAppStore } from './store/useAppStore';
import { Dashboard } from './pages/Dashboard';
import { LessonsPage } from './pages/LessonsPage';
import { FlashcardPage } from './pages/FlashcardPage';
import { WritingPage } from './pages/WritingPage';
import { PinyinListeningPage } from './pages/PinyinListeningPage';
import { SpeakingPage } from './pages/SpeakingPage';
import { PracticePage } from './pages/PracticePage';
import { MockExamPage } from './pages/MockExamPage';
import { DictionaryPage } from './pages/DictionaryPage';
import { AITutorPage } from './pages/AITutorPage';
import { SettingsPage } from './pages/SettingsPage';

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

  return <Layout>{renderPage()}</Layout>;
}
