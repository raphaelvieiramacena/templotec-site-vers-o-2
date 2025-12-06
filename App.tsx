
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Careers } from './components/Careers';
import { Footer } from './components/Footer';
import { Login } from './components/Login';
import { Partners } from './components/Partners';
import { View, Language, User } from './types';

function App() {
  // Theme management
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('theme') === 'dark' || 
        (!('theme' in window.localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  // Navigation State
  const [currentView, setCurrentView] = useState<View>('home');
  
  // Language State
  const [language, setLanguage] = useState<Language>('en');

  // Auth State
  const [user, setUser] = useState<User | undefined>(undefined);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handleLogin = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    setCurrentView('home'); // Redirect to home after login
  };

  const handleLogout = () => {
    setUser(undefined);
    setCurrentView('login');
  };

  // Render logic based on view
  const renderView = () => {
    switch(currentView) {
      case 'home':
        return (
          <>
            <Hero lang={language} setView={setCurrentView} />
            <Partners lang={language} />
            <Services lang={language} preview />
            <Portfolio lang={language} preview />
            <About lang={language} preview />
            <Contact lang={language} />
          </>
        );
      case 'about':
        return <About lang={language} />;
      case 'services':
        return <Services lang={language} />;
      case 'portfolio':
        return <Portfolio lang={language} />;
      case 'contact':
        return <Contact lang={language} />;
      case 'careers':
        return <Careers lang={language} />;
      case 'login':
        return <Login lang={language} onLogin={handleLogin} />;
      case 'profile':
        return (
          <div className="pt-24 min-h-screen text-center px-4">
             <div className="max-w-md mx-auto bg-white dark:bg-deep-800 p-8 rounded-2xl shadow-xl">
               <div className="w-24 h-24 mx-auto bg-electric rounded-full flex items-center justify-center text-4xl font-bold text-white mb-4">
                 {user?.name[0]}
               </div>
               <h2 className="text-2xl font-bold dark:text-white">{user?.name}</h2>
               <p className="text-slate-500 mb-6">{user?.email}</p>
               <button 
                onClick={handleLogout}
                className="px-6 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors font-semibold"
               >
                 Sign Out
               </button>
             </div>
          </div>
        );
      default:
        return <Hero lang={language} setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-deep-900 transition-colors duration-300 font-sans selection:bg-electric selection:text-deep-900 flex flex-col">
      <Navbar 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode}
        currentView={currentView}
        setView={setCurrentView}
        lang={language}
        setLang={setLanguage}
        user={user}
        onLogout={handleLogout}
      />
      <main className="flex-grow">
        {renderView()}
      </main>
      {currentView !== 'login' && <Footer lang={language} setView={setCurrentView} />}
    </div>
  );
}

export default App;