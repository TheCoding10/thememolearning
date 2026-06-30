import { useState, useEffect } from 'react';

export default function AchievementToast() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="achievement-toast" style={visible ? {} : { opacity: 0, transform: 'translateY(-100%)', transition: '0.3s ease' }}>
      <span className="at-icon">🎖</span>
      <span className="at-text">
        Welcome! Your learning path is ready. <span className="at-xp">0 lessons completed</span>
      </span>
      <button className="at-close" onClick={() => setVisible(false)}>✕</button>
    </div>
  );
}
