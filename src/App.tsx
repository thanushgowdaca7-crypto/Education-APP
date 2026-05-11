import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AskMitra from './pages/AskMitra';

import After10th from './pages/After10th';
import After12th from './pages/After12th';
import Explore from './pages/Explore';
import Exams from './pages/Exams';
import './App.css'; // Just keeping it if needed

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ask" element={<AskMitra />} />
            <Route path="/after-10th" element={<After10th />} />
            <Route path="/after-12th" element={<After12th />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
