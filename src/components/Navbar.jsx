import React, { useState } from 'react';
import { Sun, Moon, Menu, X, BatteryCharging } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ currentPage, setCurrentPage, isDarkMode, setIsDarkMode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'what-we-do', label: 'What We Do' },
    { id: 'products', label: 'Products' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <div className="navbar-logo" onClick={() => handleNavClick('home')}>
          <BatteryCharging className="logo-icon" />
          <span>HELIOS<span className="logo-accent">ENERGY</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Action Group */}
        <div className="navbar-actions">
          <button 
            className="theme-toggle" 
            onClick={() => setIsDarkMode(!isDarkMode)}
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun className="theme-icon" /> : <Moon className="theme-icon" />}
          </button>
          
          <button 
            className="btn btn-primary nav-cta-btn" 
            onClick={() => handleNavClick('contact')}
          >
            Get a Quote
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-toggle" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`mobile-nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button 
            className="btn btn-primary mobile-cta-btn" 
            onClick={() => handleNavClick('contact')}
          >
            Get a Quote
          </button>
        </div>
      </div>
    </nav>
  );
}
