import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext.jsx';
import { ACTIONS } from '../../context/appReducer.js';
import { HEART_REGEN_MS, HEART_TOKEN_COST } from '../../data/constants.js';

const PLATFORM_PATHS = ['/dashboard', '/courses', '/subjects'];

export default function OutOfHeartsOverlay() {
  const location = useLocation();
  const { state, dispatch } = useAppContext();
  const { profile } = state;
  const [timeLeft, setTimeLeft] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);

  const onPlatform = PLATFORM_PATHS.some(p => location.pathname.startsWith(p));

  // Reset dismissed state when hearts come back
  useEffect(() => {
    if (profile.hearts > 0) setIsDismissed(false);
  }, [profile.hearts]);

  useEffect(() => {
    if (profile.hearts > 0 || !onPlatform) return;

    const tick = () => {
      const nextAt = profile.lastHeartUpdate + HEART_REGEN_MS;
      setTimeLeft(Math.max(0, nextAt - Date.now()));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [profile.hearts, profile.lastHeartUpdate, onPlatform]);

  if (profile.hearts > 0 || !onPlatform) return null;

  const canAfford = profile.tokens >= HEART_TOKEN_COST;
  const mins = Math.floor(timeLeft / 60000);
  const secs = Math.floor((timeLeft % 60000) / 1000);
  const timerStr = timeLeft > 0 ? `${mins}:${secs.toString().padStart(2, '0')}` : 'Regenerating...';

  function handleBuyHeart() {
    if (!canAfford) return;
    dispatch({ type: ACTIONS.ADJUST_TOKENS, payload: { amount: -HEART_TOKEN_COST } });
    dispatch({ type: ACTIONS.ADJUST_HEARTS, payload: { amount: 1 } });
  }

  // Compact sticky bar shown after modal is dismissed
  if (isDismissed) {
    return (
      <div className="ooh-banner">
        <span className="ooh-banner-icon">💔</span>
        <div className="ooh-banner-text">
          <span className="ooh-banner-label">Out of hearts</span>
          <span className="ooh-banner-timer">{timerStr}</span>
        </div>
        <button
          className="ooh-banner-buy-btn"
          onClick={handleBuyHeart}
          disabled={!canAfford}
        >
          🪙 Buy 1 Heart ({HEART_TOKEN_COST} tokens)
        </button>
        <button className="ooh-banner-details-btn" onClick={() => setIsDismissed(false)}>
          View Details
        </button>
      </div>
    );
  }

  // Full modal overlay
  return (
    <div className="ooh-overlay">
      <div className="ooh-card">
        <button className="ooh-close-btn" onClick={() => setIsDismissed(true)} aria-label="Dismiss">
          ✕
        </button>

        <div className="ooh-broken-heart">💔</div>
        <h2 className="ooh-title">Out of Hearts!</h2>
        <p className="ooh-subtitle">
          All sections are locked until you have at least 1 heart.
          Hearts regenerate one at a time every 5 minutes.
        </p>

        <div className="ooh-hearts-row">
          {Array.from({ length: profile.maxHearts }, (_, i) => (
            <span key={i} className={`ooh-heart ${i < profile.hearts ? 'filled' : 'empty'}`}>❤️</span>
          ))}
        </div>

        <div className="ooh-timer-block">
          <div className="ooh-timer-label">NEXT HEART IN</div>
          <div className="ooh-timer">{timerStr}</div>
          <div className="ooh-timer-sub">1 heart every 5 minutes</div>
        </div>

        <div className="ooh-divider"><span>or</span></div>

        <button
          className="ooh-buy-btn"
          onClick={handleBuyHeart}
          disabled={!canAfford}
        >
          🪙 Spend {HEART_TOKEN_COST} Tokens for 1 Heart
        </button>

        <div className="ooh-token-balance">
          <span>🪙 {profile.tokens.toLocaleString()} tokens available</span>
          {!canAfford && (
            <span className="ooh-insufficient"> - need {HEART_TOKEN_COST - profile.tokens} more</span>
          )}
        </div>
      </div>
    </div>
  );
}
