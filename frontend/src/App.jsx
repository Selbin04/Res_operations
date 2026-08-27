import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './Home';
import Waiterspage from './pages/Waiterspage.jsx';
import Liveupdate from './pages/Liveupdates.jsx';
import Tablepage from './pages/Tablepage.jsx';
import Chairpage from './pages/Chairpage.jsx';
import { OccupiedProvider } from './OccupiedContext.jsx';
import Performance from './pages/Performance.jsx';

const App = () => {
  return (
    <OccupiedProvider>
      <div>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/liveupdate" element={<Liveupdate />} />
          <Route path="/liveupdate/table/:tableId" element={<Liveupdate />} />
          <Route path="/liveupdate/chair/:tableId/:chairId" element={<Liveupdate />} />
          <Route path="/waiters/table/:tableId" element={<Waiterspage />} />
          <Route path="/waiters/chair/:tableId/:chairId" element={<Waiterspage />} />
          <Route path="/table/:tableId" element={<Tablepage />} />
          <Route path="/chair/:tableid/:chairId" element={<Chairpage />} />
        </Routes>
      </div>
    </OccupiedProvider>
  );
};

export default App;