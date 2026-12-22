import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/fonts.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/components.css';
import './styles/shadyside.css';
import './styles/motion.css';
import './styles/art.css';
import './styles/loopsii.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root container missing');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
