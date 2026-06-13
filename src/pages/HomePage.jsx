import { Link } from 'react-router-dom';

const heroCards = [
  { to: '/quicksort', accent: 'qs-accent', icon: '⚙', title: 'Quick Sort', desc: 'Divide & conquer sorting' },
  { to: '/graph', accent: 'graph-accent', icon: '⬢', title: 'Graphs', desc: 'BFS & DFS traversals' },
  { to: '/tree', accent: 'tree-accent', icon: '◆', title: 'Trees', desc: 'Binary trees & traversals' },
  { to: '/complexity', accent: 'complexity-accent', icon: '⏲', title: 'Complexity', desc: 'Time & space analysis' },
  { to: '/exercises', accent: 'exercises-accent', icon: '✎', title: 'Exercises', desc: '30 coding challenges' },
  { to: '/problems', accent: 'exercises-accent', icon: '🏆', title: 'Problems', desc: '40 DSA tutorials' },
  { to: '/tutorial', accent: 'qs-accent', icon: '📖', title: 'Tutorial', desc: 'How this site was built' },
];

export default function HomePage() {
  return (
    <section id="hero">
      <div className="hero-content">
        <h1>Data Structures &amp; Algorithms</h1>
        <p className="hero-subtitle lead mt-2 mb-5">Interactive visual guides with Java 21 implementations</p>
        <div className="hero-cards">
          {heroCards.map(card => (
            <Link key={card.to} to={card.to} className={`hero-card ${card.accent}`}>
              <span className="hero-card-icon">{card.icon}</span>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
