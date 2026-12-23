# TC8 Energia — Site Institucional (React + TypeScript)

Site institucional da **TC8 Energia Serviço e Soluções LTDA**, empresa de engenharia elétrica, montagem de painéis, automação industrial, SPDA e laudos técnicos no Estado de São Paulo.

Deploy automático pela Vercel em [tc8-energia.vercel.app](https://tc8-energia.vercel.app/).

## O que tem no site

- Apresentação da empresa e das principais frentes de engenharia elétrica industrial, comercial e predial
- Catálogo interativo com filtro por área cobrindo os 10 serviços da TC8, com orçamento direto pelo WhatsApp já preenchido com o serviço escolhido
- Seção dedicada à montagem de painéis elétricos (QGBT, CCM, inversores, soft-starters e CLP)
- Vitrine de aplicações em campo com modal de escopo técnico detalhado e fechamento por `ESC`
- Bloco de laudos técnicos (NR-10, NBR 5410, NBR 5419 / SPDA), processo em 4 etapas e perguntas frequentes em acordeão
- Formulário de orçamento que monta a mensagem completa e abre direto no WhatsApp comercial `(19) 97404-2973`
- Layout responsivo para desktop e celular com menu drawer e botão flutuante de WhatsApp que se oculta automaticamente no topo e no rodapé

## Tecnologias

React 19, TypeScript em modo `strict`, Vite e `lucide-react`. Toda a camada de dados (serviços, aplicações, laudos, FAQ e links de contato) fica tipada em `src/data/tc8Data.ts`.

## Estrutura principal

```text
public/
└── images/                  # Logo oficial da TC8 e fotos das frentes de atuação
src/
├── components/
│   ├── CaseModal.tsx        # Modal de escopo técnico com suporte à tecla ESC
│   ├── ContactForm.tsx      # Formulário com validação e envio estruturado para WhatsApp
│   ├── Header.tsx           # Cabeçalho fixo com logo oficial e menu mobile
│   ├── Hero.tsx             # Seção principal com chamada e faixa de credenciais
│   ├── Pillars.tsx          # 4 diferenciais técnicos com transição no hover
│   └── ServicesCatalog.tsx  # Catálogo filtrável dos 10 serviços
├── data/
│   └── tc8Data.ts           # Interfaces TypeScript e conteúdo estruturado do site
├── App.tsx                  # Composição das seções, FAQ e visibilidade do WhatsApp
├── main.tsx                 # Ponto de entrada React
└── styles.css               # Sistema visual responsivo
```

## Como rodar

```bash
git clone https://github.com/EnricoTMC/tc8-energia.git
cd tc8-energia

npm install
npm run dev
```

Para validar o TypeScript e gerar o build de produção:

```bash
npm run build
```
