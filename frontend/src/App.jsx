import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './Home';
import Tablepage from './pages/Tablepage.jsx';
import Chairpage from './pages/Chairpage.jsx';

const App = () => {
  return (
    <div>
      
      <Routes>

        <Route path='/' element={<Home />} />
        <Route path="/table/:tableId" element={<Tablepage />} />
        <Route path="/chair/:tableid/:chairId" element={<Chairpage />} />
        
      </Routes>
    </div>
  );
};

export default App;