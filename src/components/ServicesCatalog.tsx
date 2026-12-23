import { useState } from 'react';
import {
  SERVICES,
  SERVICE_FILTERS,
  type ServiceCategory,
  buildWhatsAppUrl,
} from '../data/tc8Data';

export function ServicesCatalog() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section className="section section--white" id="servicos">
      <div className="container">
        <div className="services-top">
          <div>
            <div className="heading-with-bar">
              <span className="heading-bar" aria-hidden="true" />
              <h2 className="section-title">Soluções técnicas completas</h2>
            </div>
            <p className="section-subtitle">
              Projetos, execução em campo, manutenção preventiva e documentação técnica em um só
              lugar.
            </p>
          </div>
        </div>

        <div className="filter-pills" role="tablist" aria-label="Filtrar serviços por área">
          {SERVICE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-btn${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="services-grid">
          {visibleServices.map((service) => (
            <article className="service-card" key={service.id}>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-items">
                  {service.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <a
                className="service-link"
                target="_blank"
                rel="noopener noreferrer"
                href={buildWhatsAppUrl(
                  `Olá! Gostaria de um orçamento para: ${service.waSubject}.`
                )}
              >
                Solicitar orçamento →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
