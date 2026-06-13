import { Link } from 'react-router-dom';
import { TIERS } from '../../data/problemHelpers';

export default function TierNav({ currentTier }) {
  return (
    <div className="tier-nav-wrapper">
      <Link
        className="tier-link"
        to="/problems"
        style={{ borderColor: 'var(--text-muted)', color: !currentTier ? 'var(--bg-body)' : 'var(--text-primary)', background: !currentTier ? 'var(--text-muted)' : 'transparent' }}
      >
        All
      </Link>
      {TIERS.map(t => {
        const isCurrent = t.key === currentTier;
        return (
          <Link
            key={t.key}
            className={`tier-link${isCurrent ? ' current' : ''}`}
            to={`/problems/${t.page}`}
            style={{
              borderColor: t.color,
              color: isCurrent ? 'var(--bg-body)' : t.color,
              background: isCurrent ? t.color : 'transparent',
            }}
          >
            {t.key}
          </Link>
        );
      })}
    </div>
  );
}
