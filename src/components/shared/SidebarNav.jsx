import { useState, useEffect, useCallback } from 'react';

const GROUP_LABELS = {
  fundamentals: 'Fundamentals',
  impl: 'Implementation',
  advanced: 'Advanced',
  realworld: 'Real World',
};

export default function SidebarNav({ sections, title, subtitle }) {
  const [activeId, setActiveId] = useState(sections[0]?.id || '');
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const handleClick = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <nav className={`sidebar-nav${collapsed ? ' sidebar-collapsed' : ''}`}>
      <button
        className="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? '»' : '«'}
      </button>
      {!collapsed && (
        <>
          {title && (
            <div className="sidebar-header">
              <div className="sidebar-title">{title}</div>
              {subtitle && <div className="sidebar-subtitle">{subtitle}</div>}
            </div>
          )}
          <ul className="sidebar-list">
            {sections.map(({ id, num, label, group }) => (
              <li key={id}>
                {group && GROUP_LABELS[group] && (
                  <div className="sidebar-group-label">{GROUP_LABELS[group]}</div>
                )}
                <button
                  className={`sidebar-link${activeId === id ? ' active' : ''}`}
                  onClick={() => handleClick(id)}
                >
                  <span className="sidebar-num">{num}</span>
                  <span className="sidebar-label">{label}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </nav>
  );
}
