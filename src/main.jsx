// Import React
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Import BrowserRouter
import { BrowserRouter } from 'react-router-dom';

// Import CSS and App
import './index.css';
import App from './App.jsx';

// Render App inside BrowserRouter
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
);