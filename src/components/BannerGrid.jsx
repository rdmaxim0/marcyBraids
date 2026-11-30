import { ShareNetwork, Check } from '@phosphor-icons/react';
import './BannerGrid.scss';

export function BannerGrid({ images, onShare, copied }) {
  return (
    <section className="banner-grid" aria-label="Galeria em destaque">
      <div className="banner-grid__photos">
        {images.map((image, index) => (
          <div key={index} className="banner-grid__item">
            <img
              src={image.src}
              alt={image.alt}
              loading={index < 2 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
      </div>

      <div className="banner-grid__overlay">
        <div className="banner-grid__top">
          <span className="banner-grid__kicker">MARCY BRAIDS / RIO DE JANEIRO</span>

          <button
            type="button"
            className="banner-grid__share"
            onClick={onShare}
            aria-label="Compartilhar página"
            title={copied ? 'Link copiado!' : 'Compartilhar'}
          >
            {copied ? <Check size={16} weight="bold" /> : <ShareNetwork size={16} />}
          </button>
        </div>

        <span className="banner-grid__caption">Sua coroa, sua história.</span>
      </div>

      <svg
        className="banner-grid__curve"
        viewBox="0 0 440 28"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,28 Q220,0 440,28 L440,28 L0,28 Z" fill="#ffffff" />
      </svg>
    </section>
  );
}