import React, { useState } from 'react';
import './App.css';
import Home from './components/Home';
import Signup from './components/Signup';
import Login from './components/Login';
import MoodEntry from './components/MoodEntry';
import ManagerDashboard from './components/ManagerDashboard';
import ManagerLogin from './components/ManagerLogin'; 

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="App">
      {currentPage === 'home' && <Home onNavigate={navigateTo} />}
      {currentPage === 'signup' && <Signup onNavigate={navigateTo} />}
      {currentPage === 'login' && <Login onNavigate={navigateTo} />}
      {currentPage === 'mood' && <MoodEntry onNavigate={navigateTo} />}
      {currentPage === 'manager' && <ManagerDashboard onNavigate={navigateTo} />}
      {currentPage === 'manager-login' && <ManagerLogin onNavigate={navigateTo} />} 
    </div>
  );
}

export default App;