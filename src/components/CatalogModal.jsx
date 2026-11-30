import { useEffect } from 'react';
import { CaretLeft, X, ArrowUpRight } from '@phosphor-icons/react';
import './CatalogModal.scss';

export function CatalogModal({ isOpen, onClose, braids, buildWhatsAppUrl }) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="catalog-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Escolha sua trança"
    >
      <div className="catalog-modal" onClick={(e) => e.stopPropagation()}>
        <header className="catalog-modal__header">
          <button
            type="button"
            className="catalog-modal__icon-btn"
            onClick={onClose}
            aria-label="Voltar"
          >
            <CaretLeft size={20} />
          </button>

          <h2>Escolha sua trança</h2>

          <button
            type="button"
            className="catalog-modal__icon-btn"
            onClick={onClose}
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </header>

        <div className="catalog-modal__grid">
          {braids.map((braid) => (
            <article key={braid.id} className="braid-card">
              <div className="braid-card__photo">
                <img src={braid.image} alt={braid.name} loading="lazy" />
              </div>

              <h3 className="braid-card__name">{braid.name}</h3>

              <a
                href={buildWhatsAppUrl(
                  `Olá Marcy! Vim pelo link da bio e quero reservar: ${braid.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="braid-card__cta"
              >
                <span>Reservar</span>
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}