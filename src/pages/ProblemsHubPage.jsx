import problems from '../data/problems';
import { TIERS, groupProblemsByTier } from '../data/problemHelpers';
import TierHubCard from '../components/problems/TierHubCard';
import SectionHeader from '../components/layout/SectionHeader';

export default function ProblemsHubPage() {
  const grouped = groupProblemsByTier(problems);

  return (
    <section id="problems-page" className="topic-section">
      <div className="section-header" style={{ background: 'linear-gradient(135deg, rgba(171,71,188,0.12) 0%, rgba(255,23,68,0.08) 100%)', borderBottom: '3px solid #ab47bc' }}>
        <a href="/" className="back-link">&larr; Back to Home</a>
        <h2 style={{ color: '#e1bee7' }}>Most Asked DSA Questions</h2>
        <p>40 must-know problems organized by 8 difficulty tiers — select a level to begin</p>
      </div>
      <div className="container" style={{ maxWidth: 960, paddingTop: '1.5rem' }}>
        <div className="tier-hub-grid">
          {TIERS.map(tier => {
            const probs = grouped[tier.key];
            if (!probs.length) return null;
            return <TierHubCard key={tier.key} tier={tier} problems={probs} />;
          })}
        </div>
      </div>
    </section>
  );
}
