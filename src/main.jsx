import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import DraggableContainer from './components/DraggableContainer.jsx';
import TwoPlayerScreen from './components/TwoPlayerScreen.jsx';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
