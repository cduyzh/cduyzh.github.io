import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { detectInitialLanguage, languagePath } from './context/LanguageContext';
import './index.css';

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;
const requestedLanguage = new URLSearchParams(window.location.search).get('lang');

if ((requestedLanguage === 'zh' || requestedLanguage === 'en') && requestedLanguage !== detectInitialLanguage()) {
  window.location.replace(`${languagePath(requestedLanguage)}${window.location.hash}`);
} else if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
