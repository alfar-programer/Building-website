// src/App.jsx
import React from 'react';
import { BrowserRouter } from 'react-router-dom'; // ⬅️ تأكد من ده موجود
import AppRoutes from './routes/AppRoutes';
import './styles/globals.css';

function App() {
  return (
    <BrowserRouter>  {/* ⬅️ ده لازم يكون حول الـAppRoutes */}
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;