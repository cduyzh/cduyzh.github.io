import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import type { Language } from './types/i18n';

export function render(language: Language) {
  return renderToString(<StrictMode><App initialLanguage={language} /></StrictMode>);
}
