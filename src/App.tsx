import React from 'react';
import { Header } from './components/Header';
import { Home } from './pages/Home';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <Header title="Live UI Project" />
      <Home />
    </div>
  );
}
