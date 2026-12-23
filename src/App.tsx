import { useEffect, useState } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Pillars } from './components/Pillars';
import { ServicesCatalog } from './components/ServicesCatalog';
import { CaseModal } from './components/CaseModal';
import { ContactForm } from './components/ContactForm';
import {
  COMPANY_INFO,
  FAQ_ENTRIES,
  FIELD_CASES,
  LAUDO_ITEMS,
  NAV_LINKS,
  PANEL_CHECKLIST,
  PROCESS_STEPS,
  type FieldCase,
  buildWhatsAppUrl,
} from './data/tc8Data';

export default function App() {
  const [selectedCase, setSelectedCase] = useState<FieldCase | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showFab, setShowFab] = useState(false);

  useEffect(() => {
    const contactEl = document.getElementById('contato');
    const footerEl = document.querySelector('.site-footer');
    let nearBottom = false;

    const updateVisibility = () => {
      setShowFab(window.scrollY > 320 && !nearBottom);
    };

    const visibleTargets = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleTargets.add(entry.target);
          else visibleTargets.delete(entry.target);
        });
        nearBottom = visibleTargets.size > 0;
        updateVisibility();
      },
      { threshold: 0.1 }
    );

    if (contactEl) observer.observe(contactEl);
    if (footerEl) observer.observe(footerEl);
    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateVisibility);
    };
  }, []);

  return (
    <>
      <Header />

      <main>
        <Hero />

        {/* Sobre a TC8 */}
        <section className="section section--white" id="sobre">
          <div className="container">
            <div className="editorial-split">
              <div className="editorial-copy">
                <div className="heading-with-bar">
                  <span className="heading-bar" aria-hidden="true" />
                  <h2 className="section-title">
                    Infraestrutura elétrica feita para rodar sem dor de cabeça.
                  </h2>
                </div>
                <p>
                  A <strong>{COMPANY_INFO.legalName}</strong> projeta, monta e mantém instalações
                  elétricas de baixa tensão, painéis de comando, redes de alarme de incêndio,
                  automação de bombas e sistemas de SPDA em todo o Estado de São Paulo.
                </p>
                <p>
                  Nosso compromisso é obra limpa, quadros organizados com identificação completa de
                  circuitos e documentação técnica objetiva. Isso evita paradas inesperadas,
                  facilita a manutenção futura e mantém sua empresa pronta para auditorias,
                  bombeiros e seguradoras.
                </p>
                <div style={{ marginTop: '2rem' }}>
                  <a href="#contato" className="btn btn--outline-dark">
                    Falar com a engenharia
                  </a>
                </div>
              </div>

              <div className="editorial-photo">
                <img
                  src="/images/factory-infra.jpg"
                  alt="Eletrocalhas perfuradas e eletrodutos galvanizados alinhados em galpão industrial"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <Pillars />

        {/* Faixa Azul de Energia — Montagem de Painéis */}
        <section className="section section--energy" id="paineis">
          <div className="container">
            <div className="energy-grid">
              <div>
                <div className="heading-with-bar">
                  <span className="heading-bar heading-bar--white" aria-hidden="true" />
                  <h2 className="section-title">Montagem de Painéis Elétricos</h2>
                </div>
                <p className="section-subtitle">
                  Projetamos e montamos painéis de força, comando e automação sob medida —
                  organizados para facilitar qualquer diagnóstico em campo e prontos para operar com
                  confiabilidade.
                </p>

                <ul className="energy-checklist">
                  {PANEL_CHECKLIST.map((item) => (
                    <li key={item}>
                      <Check size={18} strokeWidth={2.4} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: '2.25rem' }}>
                  <a
                    href={buildWhatsAppUrl(
                      'Olá! Quero cotar um projeto de montagem de painel elétrico.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--white"
                  >
                    Cotar painel elétrico
                    <ArrowRight size={17} />
                  </a>
                </div>
              </div>

              <div className="energy-photo">
                <img
                  src="/images/panel-craft.jpg"
                  alt="Interior de painel elétrico industrial montado com barramentos de cobre e canaletas organizadas"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <ServicesCatalog />

        {/* Obras e Aplicações em Campo */}
        <section className="section section--dark" id="aplicacoes">
          <div className="container">
            <div className="heading-with-bar">
              <span className="heading-bar" aria-hidden="true" />
              <h2 className="section-title">Aplicações em campo</h2>
            </div>
            <p className="section-subtitle">
              Veja os principais escopos entregues pela equipe da TC8 em plantas industriais,
              galpões, comércios e condomínios.
            </p>

            <div className="cases-grid">
              {FIELD_CASES.map((item) => (
                <article className="case-card" key={item.id}>
                  <div className="case-thumb">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <div className="case-body">
                    <span className="case-tag">{item.tag}</span>
                    <h3 className="case-title">{item.title}</h3>
                    <p className="case-desc">{item.shortDesc}</p>
                    <div className="case-footer">
                      <span className="case-sector">{item.sector}</span>
                      <button
                        type="button"
                        className="case-btn"
                        onClick={() => setSelectedCase(item)}
                      >
                        Ver escopo →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Laudos e Processo */}
        <section className="section section--white" id="laudos">
          <div className="container">
            <div className="laudos-grid">
              <div>
                <div className="heading-with-bar">
                  <span className="heading-bar" aria-hidden="true" />
                  <h2 className="section-title">Laudos, relatórios e pareceres técnicos</h2>
                </div>
                <p className="section-subtitle">
                  Documentação clara e fundamentada para renovação de AVCB, seguradoras, auditorias
                  de NR-10 ou avaliação de galpões e edifícios.
                </p>
                <div className="editorial-photo" style={{ marginTop: '2rem' }}>
                  <img
                    src="/images/laudo-inspection.jpg"
                    alt="Engenheiro realizando inspeção termográfica em painel elétrico industrial"
                    loading="lazy"
                  />
                </div>
              </div>

              <div>
                <div className="laudos-list">
                  {LAUDO_ITEMS.map((item) => (
                    <div className="laudo-row" key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: '1.75rem' }}>
                  <a
                    href={buildWhatsAppUrl(
                      'Olá! Preciso agendar uma vistoria para laudo técnico ou SPDA.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--brand"
                  >
                    Solicitar vistoria técnica
                  </a>
                </div>
              </div>
            </div>

            <div className="process-band" id="processo">
              <div className="heading-with-bar">
                <span className="heading-bar" aria-hidden="true" />
                <h2 className="section-title">Como conduzimos cada projeto</h2>
              </div>
              <div className="process-grid">
                {PROCESS_STEPS.map((step) => (
                  <div className="process-step" key={step.number}>
                    <span className="step-num">{step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--soft" id="duvidas">
          <div className="container">
            <div className="faq-grid">
              <div>
                <div className="heading-with-bar">
                  <span className="heading-bar" aria-hidden="true" />
                  <h2 className="section-title">Perguntas frequentes</h2>
                </div>
                <p className="section-subtitle">
                  Se a sua demanda tiver alguma especificação fora do padrão, chame direto no
                  WhatsApp da engenharia.
                </p>
                <div style={{ marginTop: '1.75rem' }}>
                  <a
                    href={buildWhatsAppUrl(
                      'Olá! Tenho uma dúvida técnica sobre serviços elétricos.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-dark"
                  >
                    Falar no WhatsApp
                  </a>
                </div>
              </div>

              <div className="faq-list">
                {FAQ_ENTRIES.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={faq.question}>
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      >
                        <span>{faq.question}</span>
                        <span className="faq-plus" aria-hidden="true" />
                      </button>
                      <div className="faq-panel">
                        <div className="faq-panel-inner">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <ContactForm />
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-top">
          <a href="#inicio" aria-label="Voltar ao topo">
            <img src="/images/logo-tc8.png" alt={COMPANY_INFO.legalName} className="footer-logo" />
          </a>
          <p className="footer-statement">
            Engenharia elétrica, montagem de painéis, manutenção industrial, alarme de incêndio,
            SPDA e laudos técnicos com emissão de ART em todo o Estado de São Paulo.
          </p>
          <ul className="footer-nav">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-legal-strip">
          <div className="container footer-legal-inner">
            <span>
              © 2026 {COMPANY_INFO.legalName} · CNPJ {COMPANY_INFO.cnpj}
            </span>
            <span>Emissão de ART registrada no CREA-SP</span>
          </div>
        </div>
      </footer>

      <CaseModal selectedCase={selectedCase} onClose={() => setSelectedCase(null)} />

      <a
        href={buildWhatsAppUrl(
          'Olá! Vim pelo site da TC8 Energia e gostaria de falar com a equipe técnica.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className={`wa-fab${showFab ? '' : ' is-hidden'}`}
        aria-label="Falar no WhatsApp da TC8 Energia"
      >
        <MessageCircle size={18} />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
