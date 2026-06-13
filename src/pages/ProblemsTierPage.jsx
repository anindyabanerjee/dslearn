import { useParams, Link } from 'react-router-dom';
import problems from '../data/problems';
import { TIERS, TIER_MAP, TIER_PARAM_MAP, groupProblemsByTier } from '../data/problemHelpers';
import TierNav from '../components/problems/TierNav';
import ProblemCard from '../components/problems/ProblemCard';

export default function ProblemsTierPage() {
  const { tier: tierParam } = useParams();
  const tierKey = TIER_PARAM_MAP[tierParam];
  const tier = TIER_MAP[tierKey];

  if (!tier) {
    return <div className="container" style={{ paddingTop: 120, textAlign: 'center' }}><h2>Tier not found</h2></div>;
  }

  const grouped = groupProblemsByTier(problems);
  const tierProblems = grouped[tierKey] || [];
  const tierIndex = TIERS.findIndex(t => t.key === tierKey);
  const prevTier = tierIndex > 0 ? TIERS[tierIndex - 1] : null;
  const nextTier = tierIndex < TIERS.length - 1 ? TIERS[tierIndex + 1] : null;

  return (
    <section id="problems-page" className="topic-section">
      <div className="section-header" style={{
        background: `linear-gradient(135deg, ${tier.bg} 0%, transparent 100%)`,
        borderBottom: `3px solid ${tier.color}`
      }}>
        <Link to="/problems" className="back-link">&larr; All Problems</Link>
        <h2 style={{ color: tier.color }}>{tier.key} — {tier.label} {tier.sublabel}</h2>
        <p>{tierProblems.length} problems</p>
      </div>

      <TierNav currentTier={tierKey} />

      <div className="container" style={{ maxWidth: 920, paddingTop: '1.5rem' }}>
        {tierProblems.map((p, idx) => (
          <ProblemCard key={p.id} problem={p} num={idx + 1} tierColor={tier.color} />
        ))}

        <div className="tier-page-nav">
          {prevTier ? (
            <Link to={`/problems/${prevTier.page}`} className="btn btn-outline-light btn-sm" style={{ borderColor: prevTier.color, color: prevTier.color }}>
              &larr; {prevTier.key} — {prevTier.label} {prevTier.sublabel}
            </Link>
          ) : <span />}
          {nextTier ? (
            <Link to={`/problems/${nextTier.page}`} className="btn btn-outline-light btn-sm" style={{ borderColor: nextTier.color, color: nextTier.color }}>
              {nextTier.key} — {nextTier.label} {nextTier.sublabel} &rarr;
            </Link>
          ) : <span />}
        </div>
      </div>
    </section>
  );
}
