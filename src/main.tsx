import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import '@fontsource-variable/inter';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './styles/css/academicons.min.css';
import './styles/main.css';

const root = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production: the CV is prerendered into index.html (scripts/prerender.mjs) → hydrate it.
// Dev server: the root is empty → render from scratch.
if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
