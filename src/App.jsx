import React, { useState } from 'react';
import './index.css'
import Home from './pages/Home.jsx';
import Wave from './components/layout/Wave.jsx';
import Navbar from'./components/layout/Navbar.jsx';

function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="relative min-h-screen w-full overflow-hidden --background">

      <Wave className="text-center pt-12 text-4xl font-bold text-white tracking-tight">
        <h1>Expense Tracker</h1>
      </Wave>
      <Home />

      {/* 3. THE FLOATING DOCK */}
    <Navbar />
    </div >
  );
}

export default App
