import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { IndexPage } from './pages/IndexPage';
import { DetailPage } from './pages/DetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { LanguageSwitcher } from './components/LanguageSwitcher';

function App() {
  return (
    <Router>
      <LanguageSwitcher />
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/pokemon/:id" element={<DetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;
