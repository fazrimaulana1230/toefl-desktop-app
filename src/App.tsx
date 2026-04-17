import { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ModeSelection } from './pages/ModeSelection';
import { Dashboard } from './pages/Dashboard';
import { SimulationDashboard } from './pages/SimulationDashboard';
import { ListeningSection } from './pages/ListeningSection';
import { StructureSection } from './pages/StructureSection';
import { ReadingSection } from './pages/ReadingSection';
import { ResultPage } from './pages/ResultPage';
import { ExamController } from './components/exam/ExamController';
import { useThemeStore } from './store/themeStore';
import { TimeUpModal } from './components/TimeUpModal';

function App() {
  const { theme } = useThemeStore();

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  return (
    <HashRouter>
      <ExamController />
      <TimeUpModal />
      <Routes>
        <Route path="/" element={<ModeSelection />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/simulation" element={<SimulationDashboard />} />
        <Route path="/section/listening" element={<ListeningSection />} />
        <Route path="/section/structure" element={<StructureSection />} />
        <Route path="/section/reading" element={<ReadingSection />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
