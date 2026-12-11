import { Github, Linkedin, Mail, Phone, ArrowUpRight, MapPin, FileText, ShieldCheck, Bot, Database, Boxes } from 'lucide-react'

const PROJECTS = [
  {
    slug: 'fundacoes', tag: 'Governo · Dados Públicos',
    title: 'Observatório Nacional das Fundações Partidárias',
    desc: 'Portal de transparência que reúne e compara, em um só lugar, os dados do Fundo Partidário de 15 fundações. Front-end em React + Vite com geração estática (SSG).',
    url: 'https://fundacoespartidarias.com.br', stack: ['React', 'Vite', 'SSG'],
  },
  {
    slug: 'coffito', tag: 'Órgão Federal · Segurança',
    title: 'COFFITO — Ambiente Seguro / Ouvidoria',
    desc: 'Portal de denúncias do Conselho Federal de Fisioterapia e Terapia Ocupacional: canal anônimo e sigiloso, acompanhamento por protocolo e conformidade com a LGPD.',
    url: 'https://ouvidoriacoffito.com.br', stack: ['React', 'Supabase', 'LGPD'],
  },
  {
    slug: 'mangabeira', tag: 'Governo · Transparência',
    title: 'Portal da Transparência — Fundação João Mangabeira',
    desc: 'Plataforma pública de transparência institucional (gestão, financeiro, pessoas e programas) com navegação clara e acessível.',
    url: 'https://dadosfjmangabeira.com.br', stack: ['React', 'Vite', 'shadcn/ui'],
  },
  {
    slug: 'circuito', tag: 'Evento · Governo (GDF)',
    title: 'Circuito Brasiliense da Mulher',
    desc: 'Site do evento de corrida feminina (ICONS + Secretaria da Justiça/GDF): percurso, modalidades, regulamento e inscrições, com formulário próprio em Express/MySQL.',
    url: 'https://circuitobrasiliensemulher.com.br', stack: ['React', 'Vite', 'Express'],
  },
  {
    slug: 'advance', tag: 'Financeiro',
    title: 'Advance Precatórios',
    desc: 'Plataforma multi-página para compra de precatórios: simulação, equipe, FAQ, blog e painel administrativo. Construída com React 19 + Vite + Supabase.',
    url: 'https://advanceprecatorios.com.br', stack: ['React 19', 'Vite', 'Supabase'],
  },
  {
    slug: 'referencia', tag: 'Financeiro · Imóveis',
    title: 'Referência Capital',
    desc: 'Landing de investimento inteligente em imóveis no Brasil, com simulação de ganhos e captação de leads qualificados.',
    url: 'https://referenciacapital.com.br', stack: ['React', 'Vite'],
  },
  {
    slug: 'david', tag: 'Saúde',
    title: 'Dr. David Barreira — Reprodução Humana',
    desc: 'Site premium para especialista em reprodução humana assistida, com CMS de blog próprio e captação de leads. Front SSG + back-end Express/MySQL.',
    url: 'https://david.akza.tech', stack: ['React', 'SSG', 'Express', 'MySQL'],
  },
  {
    slug: 'sense', tag: 'Saúde · Home Care',
    title: 'Sense Cuidados',
    desc: 'Site de cuidados para a terceira idade (home care), com páginas de serviços, diferenciais e captação de contato.',
    url: 'https://sensecuidados.com.br', stack: ['WordPress', 'Web'],
  },
  {
    slug: 'nobre', tag: 'Jurídico',
    title: 'Nobre & Nobre Advogados',
    desc: 'Site de advocacia empresarial com identidade editorial sofisticada e blog headless em WordPress, com painel simplificado para a cliente.',
    url: 'https://nobreenobreadvogados.com.br', stack: ['React', 'Vite', 'WordPress headless'],
  },
  {
    slug: 'alencar', tag: 'Jurídico',
    title: 'Alencar Advocacia',
    desc: 'Site editorial sofisticado para advocacia tributária, civil e administrativa, com abertura animada e seções de áreas de atuação.',
    url: 'https://advalencar.com', stack: ['React', 'Vite', 'Animações'],
  },
  {
    slug: 'cadastral', tag: 'Contabilidade · B2B',
    title: 'Cadastral Digital',
    desc: 'Site institucional premium para contabilidade e assessoria tributária (30 anos de mercado), com identidade nova. Front React/Vite + API Express/MySQL.',
    url: 'https://cadastraldigital.com.br', stack: ['React', 'Vite', 'Express', 'MySQL'],
  },
  {
    slug: 'tecnogame', tag: 'Evento · Games',
    title: 'Brasília Tecnogame',
    desc: 'Site da maior feira gamer do DF, com identidade neon, recap de edições, competições, números do evento e galeria.',
    url: 'https://brasiliatecnogame.com.br', stack: ['React', 'Vite'],
  },
  {
    slug: 'gamevisao', tag: 'Educação · Tech',
    title: 'Game Visão do Futuro',
    desc: 'Plataforma/landing de projeto de educação, tecnologia e oportunidade para jovens, com área de inscrição. Construída em Next.js + Supabase.',
    url: 'https://gamevisaodofuturo.com.br', stack: ['Next.js', 'Supabase'],
  },
  {
    slug: 'union', tag: 'Audiovisual · Marca',
    title: 'Union Publi',
    desc: 'Site de produtora audiovisual e direção criativa, com portfólio de projetos, galeria e captação de orçamento.',
    url: 'https://union.akza.tech', stack: ['React', 'Vite'],
  },
  {
    slug: 'akza', tag: 'Institucional',
    title: 'AKZA — Produtora & Agência',
    desc: 'Site institucional com portfólio de vídeos e projetos, galeria de bastidores e integração com WhatsApp e tráfego pago.',
    url: 'https://akza.tech', stack: ['React', 'Vite', 'SEO'],
  },
  {
    slug: 'fred', tag: 'Político',
    title: 'Fred Linhares — Deputado Federal',
    desc: 'Landing page de alta concorrência para figura pública, projetada para suportar grandes picos de acesso sem perda de performance.',
    url: 'https://fredlinhares.com', stack: ['React', 'Vite', 'Performance'],
  },
  {
    slug: 'bethlira', tag: 'Infoproduto · Internacional',
    title: 'Beth Lira — Página de Vendas',
    desc: 'Página de vendas internacional (mercado francófono) para workshop de estilismo de sobrancelhas, focada em conversão e captação.',
    url: 'https://bethlira.com.br', stack: ['React', 'Vite'],
  },
  {
    slug: 'podemos', tag: 'Governo · Transparência',
    title: 'Portal da Transparência — Fundação Juntos Podemos',
    desc: 'Portal de transparência de fundação partidária: gestão institucional, aplicação de recursos e programas de educação e pesquisa, com dados públicos.',
    url: 'https://dadosfundacaopodemos.org.br', stack: ['React', 'Vite', 'SSG'],
  },
  {
    slug: 'iecap', tag: 'Terceiro Setor · Ouvidoria',
    title: 'IECAP — Portal de Ouvidoria',
    desc: 'Canal seguro e confidencial de ouvidoria para ONG de transformação social: denúncias anônimas, sugestões e elogios, com cadastro e acompanhamento.',
    url: 'https://iecap.assessoriaakza.com.br', stack: ['React', 'Vite'],
  },
  {
    slug: 'costaneto', tag: 'Político',
    title: 'Costa Neto 1516 — Deputado Federal',
    desc: 'Site de campanha para figura pública (MDB-DF): propostas, história, galeria e materiais, com captação via WhatsApp e alto desempenho.',
    url: 'https://costanetodf.com.br', stack: ['React', 'Vite', 'SSG'],
  },
  {
    slug: 'adriana', tag: 'Saúde',
    title: 'Adriana Mello — Nutrição Feminina',
    desc: 'Site editorial para nutricionista especialista em saúde da mulher, com identidade acolhedora, áreas de atuação e agendamento de consulta.',
    url: 'https://adriana.akza.tech', stack: ['React', 'Vite'],
  },
  {
    slug: 'almma', tag: 'Imobiliário · Marca',
    title: 'ALMMA — Curadoria Imobiliária',
    desc: 'Experiência web de manual de marca (brandbook) para curadoria imobiliária de alto padrão, com navegação editorial por manifesto, identidade e aplicações.',
    url: 'https://almma.akza.tech', stack: ['React', 'Vite'],
  },
  {
    slug: 'apps', tag: 'Produto · SaaS',
    title: 'Akza Apps — Suíte de Ferramentas',
    desc: 'Landing e conta unificada da suíte de produtos SaaS da Akza (Estúdio de Roteiros, Prompter e outros), com planos, assinatura e área do cliente.',
    url: 'https://apps.akza.tech', stack: ['React', 'Node', 'SaaS'],
  },
  {
    slug: 'akzaforms', tag: 'Plataforma · Forms',
    title: 'Diagnóstico Estratégico Akza',
    desc: 'Plataforma de diagnóstico e geração de propostas: formulário guiado que qualifica a empresa e monta soluções sob medida, com painel administrativo.',
    url: 'https://forms.assessoriaakza.com.br', stack: ['React', 'Vite', 'Supabase'],
  },
]

const HIGHLIGHTS = [
  { icon: Boxes, title: 'AKZA Hub — CRM SaaS multi-tenant', desc: 'Produto próprio white-label (NestJS + Prisma + React): Kanban arrastável, gestão de deals, RLS multi-tenant e captura de leads via webhook.' },
  { icon: Bot, title: 'Agentes de IA no WhatsApp', desc: 'Agentes autônomos e chatbots multicanal (Evolution API) integrados a CRMs e ferramentas via Model Context Protocol — Gemini, Claude e OpenAI.' },
  { icon: ShieldCheck, title: 'Segurança & Resposta a Incidentes', desc: 'Erradicação de malware e hardening em dezenas de ambientes WordPress/Linux, com blindagem pós-incidente e mitigação do OWASP Top 10.' },
  { icon: Database, title: 'AKZA Studio & AKZA Fin', desc: 'Plataforma de criação de conteúdo com 20 agentes de IA e sistema financeiro interno (Django + Postgres) com automações no Telegram.' },
]

const STACK = {
  'Front-end': ['React', 'React Native', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
  'Back-end': ['Node.js', 'NestJS', 'Express', 'Prisma', 'PHP 8', 'Django', 'REST / Webhooks'],
  'Dados & Infra': ['PostgreSQL', 'MySQL', 'Supabase', 'Linux', 'Docker', 'Nginx', 'PM2', 'Cloudflare'],
  'IA & Segurança': ['LLMs', 'Model Context Protocol', 'Prompt Engineering', 'OWASP Top 10', 'Pentest', 'Hardening'],
}

function Chip({ children }) {
  return <span className="inline-block rounded-full border border-line bg-panel px-3 py-1 text-xs text-slate-300">{children}</span>
}

export default function App() {
  return (
    <div className="min-h-screen">
      {/* NAV */}
      <header className="sticky top-0 z-30 border-b border-line/70 bg-ink/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-lg text-white">Paulo&nbsp;Joshua</a>
          <nav className="hidden gap-7 text-sm text-slate-400 md:flex">
            <a href="#projetos" className="hover:text-white">Projetos</a>
            <a href="#stack" className="hover:text-white">Stack</a>
            <a href="#destaques" className="hover:text-white">Destaques</a>
            <a href="#contato" className="hover:text-white">Contato</a>
          </nav>
          <a href="#contato" className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-ink hover:bg-emerald-300">Fale comigo</a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-accent/10 blur-3xl" />
        <div className="pointer-events-none absolute top-20 -left-40 h-[420px] w-[420px] rounded-full bg-accent2/10 blur-3xl" />
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="mb-4 flex items-center gap-2 text-sm text-slate-400"><MapPin size={15} /> Brasília, DF · Brasil</p>
          <h1 className="max-w-4xl font-display text-5xl leading-[1.05] text-white md:text-6xl">
            Engenheiro de Software <span className="text-accent">Full-Stack</span>, Tech Lead &amp; <span className="italic">Segurança</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-400">
            ~6 anos construindo e operando aplicações web de ponta a ponta — do React ao Node/NestJS, infraestrutura Linux, IA generativa e segurança. Já entreguei dezenas de produtos em produção para governo, empresas e terceiro setor.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projetos" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-slate-200">Ver projetos</a>
            <a href="https://github.com/paulojoshuarrm" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-slate-200 hover:border-slate-500"><Github size={16} /> GitHub</a>
            <a href="https://www.linkedin.com/in/paulo-joshua-rodrigues-ribeiro-matias-4ab7a41b0/" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-slate-200 hover:border-slate-500"><Linkedin size={16} /> LinkedIn</a>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Portfólio</p>
            <h2 className="mt-1 font-display text-3xl text-white md:text-4xl">Projetos selecionados</h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm text-slate-500 md:block">Uma amostra de sistemas e sites no ar — cada um com link para visitar.</p>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <a key={p.slug} href={p.url} target="_blank" rel="noreferrer"
               className="group overflow-hidden rounded-2xl border border-line bg-panel card-shadow transition hover:-translate-y-1 hover:border-slate-600">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
                <img src={`./shots/${p.slug}.jpg`} alt={p.title}
                     className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
                <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs text-slate-200 backdrop-blur">{p.tag}</span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl text-white">{p.title}</h3>
                  <ArrowUpRight className="shrink-0 text-slate-500 transition group-hover:text-accent" size={20} />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => <Chip key={s}>{s}</Chip>)}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* DESTAQUES */}
      <section id="destaques" className="border-y border-line bg-panel/40">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Além dos sites</p>
          <h2 className="mt-1 font-display text-3xl text-white md:text-4xl">Produtos, IA & Segurança</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {HIGHLIGHTS.map((h) => (
              <div key={h.title} className="flex gap-4 rounded-2xl border border-line bg-ink/40 p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent"><h.icon size={22} /></div>
                <div>
                  <h3 className="font-semibold text-white">{h.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STACK */}
      <section id="stack" className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">Ferramentas</p>
        <h2 className="mt-1 font-display text-3xl text-white md:text-4xl">Stack & competências</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {Object.entries(STACK).map(([group, items]) => (
            <div key={group}>
              <h3 className="mb-3 text-sm font-semibold text-slate-300">{group}</h3>
              <div className="flex flex-wrap gap-2">{items.map((i) => <Chip key={i}>{i}</Chip>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="rounded-3xl border border-line bg-gradient-to-br from-panel to-ink p-10 md:p-14">
            <h2 className="font-display text-3xl text-white md:text-4xl">Vamos construir algo juntos?</h2>
            <p className="mt-3 max-w-xl text-slate-400">Aberto a oportunidades de Engenharia de Software, Tech Lead e liderança de tecnologia.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="mailto:paulojoshuarrm@gmail.com" className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink hover:bg-emerald-300"><Mail size={16} /> paulojoshuarrm@gmail.com</a>
              <a href="tel:+5561991762682" className="flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-slate-200 hover:border-slate-500"><Phone size={16} /> +55 (61) 99176-2682</a>
              <a href="https://github.com/paulojoshuarrm" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-slate-200 hover:border-slate-500"><Github size={16} /> GitHub</a>
              <a href="https://www.linkedin.com/in/paulo-joshua-rodrigues-ribeiro-matias-4ab7a41b0/" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-slate-200 hover:border-slate-500"><Linkedin size={16} /> LinkedIn</a>
            </div>
          </div>
          <footer className="mt-10 flex flex-col items-center justify-between gap-3 text-sm text-slate-500 md:flex-row">
            <p>© 2026 Paulo Joshua Rodrigues Ribeiro Matias</p>
            <p className="flex items-center gap-1.5"><FileText size={14} /> Feito em React + Vite + Tailwind</p>
          </footer>
        </div>
      </section>
    </div>
  )
}
