import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ButtonAppBar from './components/Appbar';
import Home from './components/Home';
import Footer from './components/Footer';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import History from './components/History';
import Passport from './components/Passport';
import Alerts from './components/Alerts';
import Settings from './components/Settings';
import Profile from './components/Profile';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  return (
    <Router>
      <ButtonAppBar user={user} setUser={setUser} />

      <Routes>
        <Route path="/" element={<><Home /><Footer /></>} />

        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />

        <Route path="/dashboard" element={<Dashboard user={user} />} />
        <Route path="/history" element={<History user={user} />} />
        <Route path="/passport" element={<Passport user={user} />} />
        <Route path="/alerts" element={<Alerts user={user} />} />
        <Route path="/settings" element={<Settings user={user} />} />
        <Route path="/profile" element={<Profile user={user} />} />
      </Routes>
    </Router>
  );
}

export default App;
