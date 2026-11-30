import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { EmbedApp } from './components/embed/EmbedApp';
import './index.css';

const isEmbed = new URLSearchParams(window.location.search).get('embed') === 'true';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {isEmbed ? <EmbedApp /> : <App />}
  </React.StrictMode>
);
