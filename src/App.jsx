// Import Routes and Route
import { Routes, Route } from 'react-router-dom';

// Import Home page
import Home from './pages/Home';

// Import CSS
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}

export default App;