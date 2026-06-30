import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="nav-logo" to="/" style={{ color: 'white', marginBottom: '0.75rem', display: 'inline-flex' }}>
              <img className="logo-mark-img" src="/MEMOIMAGE.png" alt="MemoLearning logo" />
              MemoLearning
            </Link>
            <p>Duolingo-style learning for Mathematics, Physics, Computer Science, and Finance. Built for ambitious people who want to master high-value technical skills - one lesson at a time.</p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
              <a href="#" className="footer-social">𝕏</a>
              <a href="#" className="footer-social">in</a>
              <a href="#" className="footer-social">▶</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Product</h4>
            <ul>
              <li><a href="#subjects">Subjects</a></li>
              <li><a href="#features">Gamification</a></li>
              <li><a href="#ai">AI Tutor</a></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press Kit</a></li>
              <li><a href="#">Partners</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Community</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="mailto:hello@memolearning.com">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MemoLearning.com - All rights reserved.</p>
          <p style={{ color: 'rgba(255,255,255,0.3)' }}>Built for lifelong STEM learners 🧠</p>
        </div>
      </div>
    </footer>
  );
}
