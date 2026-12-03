import { useState } from 'react';
import {
  SealCheck,
  MapPin,
  InstagramLogo,
  WhatsappLogo,
  CalendarBlank,
  ArrowUpRight,
  Asterisk,
  ArrowsOutSimple,
} from '@phosphor-icons/react';
import { BannerGrid } from './components/BannerGrid';
import { CatalogModal } from './components/CatalogModal';
import foto1 from './assets/nago.jpeg';
import foto2 from './assets/barrel.jpeg';
import foto3 from './assets/gypsy.jpeg';
import foto4 from './assets/fulani.jpeg';
import bannerFoto from './assets/fulani.jpeg';
import './App.scss';

const WHATSAPP_NUMBER = '5521983741833';
const INSTAGRAM_HANDLE = 'marcybraids__';
const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const BANNER_IMAGES = [
  { src: foto1, alt: 'Nagô Desenhada' },
  { src: foto2, alt: 'Barrel Twist' },
  { src: foto3, alt: 'Gypsy Braids' },
  { src: foto4, alt: 'Fulani Braids' },
];

const BRAID_CATALOG = [
  { id: 'nago', name: 'Nagô', image: foto1 },
  { id: 'box-braids', name: 'Barrel Twist', image: foto2 },
  { id: 'gypsy', name: 'Gypsy Braids', image: foto3 },
  { id: 'fulani', name: 'Fulani Braids', image: foto4 },
];

export function App() {
  const [copied, setCopied] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);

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
            {/* 1. Reservar meu horário */}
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

            

            {/* 3. Vamos conversar? */}
            <a
              href={buildWhatsAppUrl(
                'Olá Marcy! Gostaria de fazer um orçamento pelo WhatsApp.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="link-btn"
            >
              <span className="link-btn__thumb link-btn__thumb--icon">
                <WhatsappLogo size={20} />
              </span>
              <div className="link-btn__text">
                <strong>Horários Disponíveis</strong>
                <span>Orçamentos pelo WhatsApp</span>
              </div>
              <ArrowUpRight size={17} className="link-btn__arrow" />
            </a>

            {/* 4. Mais que tranças, identidade */}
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

          {/* Seção FEITO COM RAIZ (Grid de 3 imagens clicáveis) */}
          <section className="roots-section" aria-label="Feito com raiz">
            <div className="roots-section__header">
              <span>FEITO COM RAIZ</span>
              <Asterisk size={15} weight="bold" />
            </div>

            <div className="roots-grid">
              {BRAID_CATALOG.reverse().slice(0, 3).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="roots-card"
                  onClick={() => setCatalogOpen(true)}
                  aria-label={`Ver ${item.name} no catálogo`}
                >
                  <img src={item.image} alt={item.name} loading="lazy" />

                  {/* Ícone indicador de clique/expansão para mobile */}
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

      <CatalogModal
        isOpen={catalogOpen}
        onClose={() => setCatalogOpen(false)}
        braids={BRAID_CATALOG}
        buildWhatsAppUrl={buildWhatsAppUrl}
      />
    </div>
  );
}

export default App;