import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Teams from './pages/Teams';
import TeamDetails from './pages/TeamDetails'; // Новата страница

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<Teams />} /> {/* Сега Teams е главната страница */}
          <Route path="/team/:teamId" element={<TeamDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

