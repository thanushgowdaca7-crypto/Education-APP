import { NavLink } from 'react-router-dom';
import { Bot, Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-container">
        <NavLink to="/" className="nav-logo">
          <Bot className="logo-icon" size={28} />
          <span>PathFinder <span className="logo-highlight">Mitra</span></span>
        </NavLink>

        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <NavLink to="/" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to="/ask" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Ask Mitra</NavLink>
          <NavLink to="/after-10th" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>After 10th</NavLink>
          <NavLink to="/after-12th" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>After 12th</NavLink>
          <NavLink to="/explore" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Explore</NavLink>
          <NavLink to="/exams" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Exams</NavLink>
          
          <div className="lang-selector">
            <Globe size={18} />
            <select>
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="ta">தமிழ் (Tamil)</option>
            </select>
          </div>
        </div>

        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
