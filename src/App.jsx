import { Suspense, useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react'
import './App.css'
import Bottles from './components/Bottles/Bottles'

const bottlesPromise = fetch('./bottles.json').then(res => res.json())

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="app-container">
      <header className="theme-toggle-header">
        <button
          onClick={toggleTheme}
          className="theme-toggle-btn"
          aria-label={`Switch to ${theme === 'dark' ? 'day' : 'night'} mode`}
          title={`Switch to ${theme === 'dark' ? 'day' : 'night'} mode`}
        >
          <div className={`theme-icon-wrapper ${theme}`}>
            {theme === 'dark' ? (
              <Sun size={20} className="sun-icon" />
            ) : (
              <Moon size={20} className="moon-icon" />
            )}
          </div>
          <span className="theme-toggle-text">
            {theme === 'dark' ? 'Day Mode' : 'Night Mode'}
          </span>
        </button>
      </header>

      <Suspense fallback={
        <div className="loading-state">
          <div className="spinner-large"></div>
          <p>Loading catalog...</p>
        </div>
      }>
        <Bottles bottlesPromise={bottlesPromise} />
      </Suspense>
    </div>
  )
}

export default App