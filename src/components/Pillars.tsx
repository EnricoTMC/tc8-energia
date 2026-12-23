import { Clock, LayoutPanelLeft, ShieldCheck, Zap } from 'lucide-react';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Segurança e ART formal',
    description:
      'Obras, adequações e laudos acompanhados de ART registrada no CREA-SP, dentro da NR-10 e normas ABNT.',
  },
  {
    icon: LayoutPanelLeft,
    title: 'Acabamento de bancada',
    description:
      'Quadros setorizados, barramentos em cobre bem dimensionados e anilhamento completo de cada condutor.',
  },
  {
    icon: Zap,
    title: 'Frente completa em campo',
    description:
      'Da eletrocalha e passagem de cabos até programação de CLP, casa de bombas, alarme de incêndio e SPDA.',
  },
  {
    icon: Clock,
    title: 'Parada planejada',
    description:
      'Montagem e testes prévios em bancada para executar trocas e retrofits em janelas programadas sem travar sua produção.',
  },
];

export function Pillars() {
  return (
    <section className="section section--dark">
      <div className="container">
        <div className="pillars-head">
          <h2 className="section-title">Por que empresas fecham com a TC8 Energia</h2>
          <p className="section-subtitle">
            O padrão de acabamento que você vê no painel é o mesmo que garante segurança e
            previsibilidade para a sua operação.
          </p>
        </div>

        <div className="pillars-grid">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article className="pillar-card" key={pillar.title}>
                <div className="pillar-icon-wrap" aria-hidden="true">
                  <Icon size={25} strokeWidth={2} />
                </div>
                <h3>{pillar.title}</h3>
                <span className="pillar-rule" aria-hidden="true" />
                <p>{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
