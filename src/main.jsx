import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerGsap } from './animations/gsapConfig';
import './styles/globals.css';
import App from './App.jsx';

registerGsap();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
