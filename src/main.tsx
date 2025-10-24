import React from 'react';
import ReactDOM from 'react-dom/client';
import AppRouter from './routes/Router';
import './index.css';
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react"

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppRouter />
    <Analytics />
    <SpeedInsights/>
  </React.StrictMode>
);
