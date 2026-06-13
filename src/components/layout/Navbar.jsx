import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/tutorial', label: 'Tutorial' },
  { to: '/quicksort', label: 'Quick Sort' },
  { to: '/graph', label: 'Graphs' },
  { to: '/tree', label: 'Trees' },
  { to: '/complexity', label: 'Complexity' },
  { to: '/exercises', label: 'Exercises' },
  { to: '/problems', label: 'Problems' },
];

export default function Navbar() {
  useEffect(() => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    const handleScroll = () => {
      navbar.style.boxShadow = window.scrollY > 50
        ? '0 2px 20px rgba(0,0,0,0.4)'
        : 'none';
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
      <div className="container-fluid px-3">
        <NavLink className="navbar-brand" to="/">DSLearn</NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto">
            {navItems.map(({ to, label }) => (
              <li className="nav-item" key={to}>
                <NavLink
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  to={to}
                  end={to === '/'}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
