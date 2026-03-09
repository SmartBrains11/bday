import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Journey from './pages/Journey';
import Memories from './pages/Memories';
import LoveLetter from './pages/LoveLetter';

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/love-letter" element={<LoveLetter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
