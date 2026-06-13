import { Link } from 'react-router-dom';

export default function TierHubCard({ tier, problems }) {
  return (
    <Link to={`/problems/${tier.page}`} className="tier-hub-card" style={{ borderLeft: `4px solid ${tier.color}` }}>
      <div className="tier-hub-card-header">
        <span className="tier-hub-badge" style={{ background: tier.color, color: 'var(--bg-body)' }}>{tier.key}</span>
        <div>
          <h3 style={{ color: tier.color }}>{tier.label} {tier.sublabel}</h3>
          <span className="tier-count">{problems.length} problems</span>
        </div>
      </div>
      <ul className="tier-hub-problems">
        {problems.map((p, idx) => (
          <li key={p.id}>
            <span className="prob-num" style={{ background: tier.color, color: 'var(--bg-body)' }}>{idx + 1}</span>
            {p.title}
          </li>
        ))}
      </ul>
      <span className="tier-hub-card-footer" style={{ color: tier.color }}>View problems &rarr;</span>
    </Link>
  );
}
