import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES, buildWhatsAppUrl } from '../data/tc8Data';

interface QuoteFormState {
  nome: string;
  telefone: string;
  empresa: string;
  servico: string;
  mensagem: string;
}

const INITIAL_STATE: QuoteFormState = {
  nome: '',
  telefone: '',
  empresa: '',
  servico: '',
  mensagem: '',
};

export function ContactForm() {
  const [form, setForm] = useState<QuoteFormState>(INITIAL_STATE);
  const [feedback, setFeedback] = useState<string>('');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nome = form.nome.trim();
    const telefone = form.telefone.trim();
    const empresa = form.empresa.trim();
    const servico = form.servico.trim();
    const mensagem = form.mensagem.trim();

    if (!nome || !telefone || !servico || !mensagem) {
      setFeedback(
        'Preencha nome, WhatsApp/telefone, serviço de interesse e uma breve descrição da demanda.'
      );
      return;
    }

    const lines = [
      'Olá, equipe TC8 Energia! Solicito um orçamento técnico:',
      '',
      `Nome: ${nome}`,
      `Telefone: ${telefone}`,
      empresa ? `Empresa/Condomínio: ${empresa}` : null,
      `Serviço: ${servico}`,
      `Detalhes: ${mensagem}`,
    ].filter((line): line is string => line !== null);

    setFeedback('Abrindo sua solicitação preenchida no WhatsApp oficial da TC8 Energia...');
    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  }

  return (
    <section className="section section--dark" id="contato">
      <div className="container">
        <div className="contact-grid">
          <div>
            <div className="heading-with-bar">
              <span className="heading-bar" aria-hidden="true" />
              <h2 className="section-title">Solicite seu orçamento técnico</h2>
            </div>
            <p className="section-subtitle">
              Conte rapidamente o que precisa executar ou corrigir. Sua mensagem vai direto para o
              WhatsApp da equipe técnica da TC8.
            </p>

            <div className="contact-meta-list">
              <div className="contact-meta-item">
                <span className="contact-meta-label">WhatsApp e Telefone</span>
                <a href={COMPANY_INFO.phoneHref} className="contact-meta-value">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <div className="contact-meta-item">
                <span className="contact-meta-label">E-mail</span>
                <a href={`mailto:${COMPANY_INFO.email}`} className="contact-meta-value">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="contact-meta-item">
                <span className="contact-meta-label">Atendimento</span>
                <span className="contact-meta-value">
                  {COMPANY_INFO.region} · {COMPANY_INFO.hours}
                </span>
              </div>
            </div>
          </div>

          <form className="studio-form" onSubmit={handleSubmit} noValidate>
            <div className="studio-form-row">
              <div className="studio-field">
                <label htmlFor="nome">Nome completo *</label>
                <input
                  type="text"
                  id="nome"
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  placeholder="Como podemos te chamar?"
                  required
                />
              </div>
              <div className="studio-field">
                <label htmlFor="telefone">WhatsApp / Telefone *</label>
                <input
                  type="tel"
                  id="telefone"
                  value={form.telefone}
                  onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                  placeholder="(19) 99999-9999"
                  required
                />
              </div>
            </div>

            <div className="studio-form-row">
              <div className="studio-field">
                <label htmlFor="empresa">Empresa ou Condomínio</label>
                <input
                  type="text"
                  id="empresa"
                  value={form.empresa}
                  onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                  placeholder="Nome da empresa e cidade"
                />
              </div>
              <div className="studio-field">
                <label htmlFor="servico">Serviço de interesse *</label>
                <select
                  id="servico"
                  value={form.servico}
                  onChange={(e) => setForm({ ...form, servico: e.target.value })}
                  required
                >
                  <option value="">Selecione...</option>
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.waSubject}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="studio-field">
              <label htmlFor="mensagem">Detalhes da demanda *</label>
              <textarea
                id="mensagem"
                value={form.mensagem}
                onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                placeholder="Informe cidade, tipo de imóvel (indústria, galpão, condomínio) e o serviço necessário."
                required
              />
            </div>

            {feedback && (
              <div className="form-feedback is-visible" role="status" aria-live="polite">
                {feedback}
              </div>
            )}

            <div>
              <button type="submit" className="btn btn--brand">
                Enviar solicitação no WhatsApp
                <ArrowRight size={17} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
