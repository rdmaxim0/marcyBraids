import { useState, useEffect } from 'react';
import {
  SealCheck,
  MapPin,
  InstagramLogo,
  WhatsappLogo,
  CalendarBlank,
  ArrowUpRight,
  Asterisk,
  ArrowsOutSimple,
  X,
} from '@phosphor-icons/react';
import { BannerGrid } from './components/BannerGrid';
import bannerFoto from './assets/fulani.jpeg';
import foto1 from './assets//nago.jpeg';
import foto2 from './assets/barrel.jpeg';
import foto4 from './assets/fulani.jpeg';
import './App.scss';

const WHATSAPP_NUMBER = '5521983741833';
const INSTAGRAM_HANDLE = 'marcybraids__';
const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// 3 serviços da galeria (ajuste o nome/foto conforme os seus arquivos B1, B2, B4)
const GALLERY_ITEMS = [
  { id: 'fulani', name: 'Fulani Braids', image: foto4 },
  { id: 'nago', name: 'Nagô', image: foto1 },
  { id: 'barrel-twist', name: 'Barrel Twist', image: foto2 },
];

export function App() {
  const [copied, setCopied] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Fecha com ESC e trava o scroll do fundo quando a foto estiver aberta
  useEffect(() => {
    if (!selectedPhoto) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhoto]);

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Marcy Braids | Links Oficiais',
          text: 'A rua escuta e a preta fala.',
          url,
        });
        return;
      } catch {
        // Usuário cancelou
      }
    }

    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="bio-page">
      <main className="bio-card-shell">
        <BannerGrid
          image={bannerFoto}
          alt="Marcy Braids - Rio de Janeiro"
          onShare={handleShare}
          copied={copied}
        />

        <div className="bio-content">
          <div className="bio-avatar">
            <img src="/logo.png" alt="Logo Marcy Braids" />
          </div>

          <header className="bio-profile">
            <h1 className="bio-profile__name">
              Marcy Braids
              <SealCheck size={19} weight="fill" className="bio-profile__verified" />
            </h1>

            <p className="bio-profile__handle">@{INSTAGRAM_HANDLE}</p>
            <p className="bio-profile__bio">A rua escuta e a preta fala.</p>

            <span className="bio-profile__location">
              <MapPin size={13} />
              Campo Grande · RJ
            </span>

            <div className="bio-socials">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <InstagramLogo size={22} />
              </a>
              <a
                href={buildWhatsAppUrl('Olá Marcy! Vim pelo link da bio.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsappLogo size={22} />
              </a>
              <a
                href={buildWhatsAppUrl('Olá Marcy! Qual o endereço do estúdio em Campo Grande?')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Localização"
              >
                <MapPin size={22} />
              </a>
            </div>
          </header>

          <section className="bio-links" aria-label="Links principais">
            <a
              href={buildWhatsAppUrl(
                'Olá Marcy! Vim pelo link da bio e quero reservar meu horário.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="link-btn link-btn--primary"
            >
              <span className="link-btn__thumb link-btn__thumb--icon">
                <CalendarBlank size={20} />
              </span>
              <div className="link-btn__text">
                <strong>Reservar meu horário</strong>
                <span>Escolher trança &amp; horário</span>
              </div>
              <ArrowUpRight size={17} className="link-btn__arrow" />
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-btn"
            >
              <span className="link-btn__thumb link-btn__thumb--photo">
                <img src={foto4} alt="Instagram Marcy Braids" />
              </span>
              <div className="link-btn__text">
                <strong>Mais que tranças, identidade</strong>
                <span>Acompanhe no Instagram</span>
              </div>
              <ArrowUpRight size={17} className="link-btn__arrow" />
            </a>
          </section>

          <section className="roots-section" aria-label="Feito com raiz">
            <div className="roots-section__header">
              <span>FEITO COM RAIZ</span>
              <Asterisk size={15} weight="bold" />
            </div>

            <div className="roots-grid">
              {GALLERY_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="roots-card"
                  onClick={() => setSelectedPhoto(item)}
                  aria-label={`Ampliar foto de ${item.name}`}
                >
                  <img src={item.image} alt={item.name} loading="lazy" />

                  <span className="roots-card__hint" aria-hidden="true">
                    <ArrowsOutSimple size={13} weight="bold" />
                  </span>

                  <span className="roots-card__label">{item.name}</span>
                </button>
              ))}
            </div>
          </section>

          <footer className="bio-footer">
            <div className="bio-footer__brand">
              <span>Marcy</span>
              <span>Braids</span>
            </div>
            <p className="bio-footer__tagline">
              Trançando histórias. Valorizando raízes.
            </p>
            <span className="bio-footer__city">
              CAMPO GRANDE · RIO DE JANEIRO
            </span>
          </footer>
        </div>
      </main>

      {selectedPhoto && (
        <div
          className="photo-lightbox"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.name}
        >
          <button
            type="button"
            className="photo-lightbox__close"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Fechar foto"
          >
            <X size={24} weight="bold" />
          </button>

          <img
            src={selectedPhoto.image}
            alt={selectedPhoto.name}
            className="photo-lightbox__img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default App;