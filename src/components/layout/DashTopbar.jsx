import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext.jsx';
import { getLevelFromXp } from '../../context/appReducer.js';

export default function DashTopbar() {
  const { state } = useAppContext();
  const { profile } = state;
  const level = getLevelFromXp(profile.xp);

  return (
    <header className="dash-topbar">
      <div className="dash-topbar-inner">
        <Link className="dash-logo" to="/">
          <img className="logo-mark-img logo-mark-img-sm" src="/MEMOIMAGE.png" alt="MemoLearning logo" />
          MemoLearning
        </Link>

        <div className="dash-stats-row">
          <div className="dash-stat-pill">
            <span className="icon" style={{ color: '#ff6b35' }}>🔥</span>
            <span className="dash-stat-value">{profile.streak.toLocaleString()}</span>
            <span className="dash-stat-label">day streak</span>
          </div>
          <div className="dash-stat-pill">
            <span className="icon" style={{ color: 'var(--amber-400)' }}>⚡</span>
            <span className="dash-stat-value">{profile.xp.toLocaleString()}</span>
            <span className="dash-stat-label">XP</span>
          </div>
          <div className="dash-stat-pill">
            <span className="icon">🏆</span>
            <span className="dash-stat-value">Level {level}</span>
          </div>
          <div className="dash-stat-pill dash-stat-pill-token" title="Tokens">
            <span className="icon">🪙</span>
            <span className="dash-stat-value">{profile.tokens.toLocaleString()}</span>
            <span className="dash-stat-label">tokens</span>
          </div>
          <div className="dash-stat-pill" style={{ background: 'var(--blue-50)', borderColor: 'var(--blue-200)' }}>
            <span className="icon">💎</span>
            <span className="dash-stat-value" style={{ color: 'var(--blue-700)' }}>{profile.gems.toLocaleString()}</span>
            <span className="dash-stat-label" style={{ color: 'var(--blue-400)' }}>gems</span>
          </div>
          <div className="dash-stat-pill dash-stat-pill-heart" title="Hearts">
            <span className="icon">❤️</span>
            <div className="dash-heart-pill-body">
              <div className="dash-heart-row" aria-label={`${profile.hearts} hearts`}>
                {Array.from({ length: profile.maxHearts }, (_, i) => (
                  <span key={i} className={`dash-heart ${i < profile.hearts ? 'filled' : 'empty'}`}>❤️</span>
                ))}
              </div>
              <span className="dash-stat-label">hearts</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: 'auto' }}>
          <button className="dash-icon-btn" title="Notifications">
            🔔
            <span className="notif-dot"></span>
          </button>
          <button className="dash-icon-btn" title="Search">🔍</button>
          <div className="dash-avatar" title="Your profile">P</div>
        </div>
      </div>
    </header>
  );
}
