import { useEffect } from 'react';
import { X } from 'lucide-react';
import { type FieldCase, buildWhatsAppUrl } from '../data/tc8Data';

interface CaseModalProps {
  selectedCase: FieldCase | null;
  onClose: () => void;
}

export function CaseModal({ selectedCase, onClose }: CaseModalProps) {
  useEffect(() => {
    if (!selectedCase) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCase, onClose]);

  if (!selectedCase) return null;

  return (
    <div
      className="modal-backdrop is-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <span className="modal-cat">{selectedCase.tag}</span>
          <button
            type="button"
            className="modal-close"
            aria-label="Fechar janela"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>
        <img src={selectedCase.image} alt={selectedCase.alt} className="modal-img" />
        <div className="modal-body">
          <h3 id="modalTitle" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
            {selectedCase.title}
          </h3>
          <p style={{ marginTop: '0.65rem', color: 'var(--ink-body)', fontSize: '0.94rem' }}>
            {selectedCase.summary}
          </p>
          <ul className="modal-specs">
            {selectedCase.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
          <div className="modal-actions">
            <a
              href={buildWhatsAppUrl(selectedCase.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--brand btn--sm"
            >
              Orçar projeto semelhante
            </a>
            <button type="button" className="btn btn--outline-dark btn--sm" onClick={onClose}>
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
