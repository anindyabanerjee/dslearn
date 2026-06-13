import { Link } from 'react-router-dom';

export default function SectionHeader({ title, subtitle, bgClass, backTo = '/', backLabel = 'Back to Home' }) {
  return (
    <div className={`section-header ${bgClass || ''}`}>
      <Link to={backTo} className="back-link">&larr; {backLabel}</Link>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}
