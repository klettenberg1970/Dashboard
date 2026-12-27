// navigation.jsx (oder App.jsx)
import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router";

import Navigation from './components/Navigation/navigation';

import Login from './pages/Login/login';
import Dashboard from './pages/Dashboard/dashboard';
import News from './pages/Nachrichten/news';
import Links from './pages/Links/links';
import ObsidianCreate from './pages/Obsidian/ObsidianCreate/obsidianCreate';
import ObsidianShow from './pages/Obsidian/ObsidianShow/obsidianShow';


// Beispiel-Komponenten


export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(sessionStorage.getItem('token')));

  return (
   <BrowserRouter basename={import.meta.env.BASE_URL}>
      {!isLoggedIn ? (
        <Login onLoginSuccess={() => setIsLoggedIn(true)} />
      ) : (
        <>
          {/* Die Navigationsleiste */}
          <Navigation />
          {/* Die Routen-Definition */}
          <Routes>
            <Route path="/" element={<Dashboard />} />
              <Route path="/news" element={<News />} />
            <Route path="/links" element={<Links />} />
            <Route path="/obsidian/create" element={<ObsidianCreate />} />
            <Route path="/obsidian/show" element={<ObsidianShow />} />
          
          </Routes>
        </>
      )}
    </BrowserRouter>
  );
}