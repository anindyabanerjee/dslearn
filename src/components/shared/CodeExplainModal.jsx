export default function CodeExplainModal({ show, onClose, title, category, content }) {
  if (!show) return null;

  return (
    <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={onClose}>
      <div className="modal-dialog modal-dialog-centered modal-lg" onClick={e => e.stopPropagation()}>
        <div className="modal-content" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}>
          <div className="modal-header" style={{ borderBottom: '1px solid var(--border)' }}>
            <div>
              <h5 className="modal-title" style={{ fontFamily: "'Cascadia Code','Fira Code',monospace", color: 'var(--emerald-light)' }}>{title}</h5>
              <span className="badge rounded-pill" style={{ background: 'var(--emerald-dim)', color: 'var(--emerald)', fontSize: '0.7rem', marginTop: '0.25rem', display: 'inline-block' }}>{category}</span>
            </div>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: content }} />
        </div>
      </div>
    </div>
  );
}
