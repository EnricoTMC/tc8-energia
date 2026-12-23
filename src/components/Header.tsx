import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS, buildWhatsAppUrl } from '../data/tc8Data';

const DEFAULT_WA_MSG =
  'Olá, gostaria de solicitar um orçamento técnico com a TC8 Energia.';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#inicio" className="brand-logo-link" aria-label="TC8 Energia — Início">
            <img
              src="/images/logo-tc8.png"
              alt={COMPANY_INFO.legalName}
              className="brand-logo-img"
            />
          </a>

          <nav aria-label="Navegação principal">
            <ul className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a href={COMPANY_INFO.phoneHref} className="header-phone">
              {COMPANY_INFO.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(DEFAULT_WA_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--brand btn--sm"
            >
              Orçamento Técnico
            </a>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-label={drawerOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobileDrawer"
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            {drawerOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div
        className={`mobile-drawer${drawerOpen ? ' is-open' : ''}`}
        id="mobileDrawer"
        aria-hidden={!drawerOpen}
      >
        <ul className="mobile-nav-list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setDrawerOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-drawer-footer">
          <a href={COMPANY_INFO.phoneHref} className="btn btn--outline-white">
            Ligar: {COMPANY_INFO.phoneDisplay}
          </a>
          <a
            href={buildWhatsAppUrl(DEFAULT_WA_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--brand"
          >
            Solicitar orçamento no WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
