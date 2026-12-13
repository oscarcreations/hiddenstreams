import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/podcastio.css';
import './styles/podcastio-overrides.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
