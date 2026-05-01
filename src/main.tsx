import React from 'react';
import ReactDOM from 'react-dom/client';
// Import parents first — side effect mutates students with named-parent child names
import './data/parents';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
