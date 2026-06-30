import { useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useNavbarScroll } from '../../hooks/useNavbarScroll.js';

export default function Navbar({ solid = false }) {
  const navRef = useRef(null);
  const location = useLocation();
  useNavbarScroll(navRef);

  return (
    <nav className={`navbar${solid ? ' solid' : ''}`} id="navbar" ref={navRef}>
      <div className="nav-inner">
        <Link className="nav-logo" to="/">
          <img className="logo-mark-img" src="/MEMOIMAGE.png" alt="MemoLearning logo" />
          MemoLearning
        </Link>
        <ul className="nav-links">
          <li><a href="#how">How It Works</a></li>
          <li><a href="#subjects">Subjects</a></li>
          <li><a href="#features">Features</a></li>
        </ul>
        <div className="nav-actions">
          <Link to="/dashboard" className="btn btn-ghost btn-sm">Log In</Link>
          <Link to="/onboarding" className="btn btn-primary btn-sm">Get Started Free</Link>
        </div>
      </div>
    </nav>
  );
}
