import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './application/theme/fonts';
import CvEditor from './pages/CvEditor';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CvEditor />
  </StrictMode>,
);
