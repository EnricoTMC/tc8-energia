import { ArrowRight } from 'lucide-react';
import { HERO_HIGHLIGHTS, buildWhatsAppUrl } from '../data/tc8Data';

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-bg" aria-hidden="true">
        <img
          src="/images/hero-engineer.jpg"
          alt="Engenheiro eletricista da TC8 Energia equipado conforme NR-10 inspecionando painel elétrico industrial"
        />
      </div>

      <div className="hero-main">
        <div className="container">
          <div className="hero-copy">
            <h1 className="hero-title">
              Engenharia elétrica e automação para empresas <strong>que não podem parar.</strong>
            </h1>
            <div className="hero-lead-wrap">
              <span className="hero-bar" aria-hidden="true" />
              <p className="hero-lead">
                Montagem de painéis, instalações industriais e prediais, manutenção preventiva, SPDA
                e laudos técnicos com emissão de ART em todo o Estado de São Paulo.
              </p>
            </div>
            <div className="hero-ctas">
              <a
                href={buildWhatsAppUrl(
                  'Olá, gostaria de solicitar um orçamento técnico com a TC8 Energia.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--brand"
              >
                Solicitar orçamento no WhatsApp
                <ArrowRight size={17} />
              </a>
              <a href="#servicos" className="btn btn--outline-white">
                Ver serviços
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-strip">
        <div className="container hero-strip-inner">
          {HERO_HIGHLIGHTS.map((item) => (
            <span className="strip-item" key={item}>
              <span className="strip-accent" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
