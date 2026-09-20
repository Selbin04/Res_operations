import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './Home';
import Waiterspage from './pages/Waiterspage.jsx';
import Liveupdate from './pages/Liveupdates.jsx';
import Loginroute from './Loginroute.jsx';
import { OccupiedProvider } from './OccupiedContext.jsx';
import { AuthProvider } from './AuthContext.jsx';
import Performance from './pages/Performance.jsx';
import Login from './login.jsx';  
import Register from './Register.jsx';
import StaffList from './pages/StaffList.jsx';
const App = () => {
  return (
    <AuthProvider>
      <OccupiedProvider>
        <div>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <Loginroute>
                  <Home />
                </Loginroute>
              }
            />
            <Route
              path="/performance"
              element={
                <Loginroute roles={['Owner', 'Manager', 'Admin']}>
                  <Performance />
                </Loginroute>
              }
            />
            <Route
              path="/liveupdate"
              element={
                <Loginroute>
                  <Liveupdate />
                </Loginroute>
              }
            />
            <Route
              path="/liveupdate/table/:tableId"
              element={
                <Loginroute>
                  <Liveupdate />
                </Loginroute>
              }
            />
            <Route
              path="/liveupdate/chair/:tableId/:chairId"
              element={
                <Loginroute>
                  <Liveupdate />
                </Loginroute>
              }
            />
            <Route
              path="/waiters/table/:tableId"
              element={
                <Loginroute>
                  <Waiterspage />
                </Loginroute>
              }
            />
            <Route
              path="/waiters/chair/:tableId/:chairId"
              element={
                <Loginroute>
                  <Waiterspage />
                </Loginroute>
              }
            />
            
            <Route path="/register" element={<Register />} />
            <Route
              path="/staff-list"
              element={
                <Loginroute roles={['Owner', 'Manager', 'Admin']}>
                  <StaffList />
                </Loginroute>
              }
            />
          </Routes>
        </div>
      </OccupiedProvider>
    </AuthProvider>
  );
};

export default App;