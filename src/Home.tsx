import { useMemo } from 'react';

type Report = {
  id: number;
  type: string;
  description: string;
  photoUrl?: string;
  location: { lat: number; lng: number };
  createdAt: string;
};

type HomeProps = {
  reports: Report[];
  onOpenMap: () => void;
  onNewReport: () => void;
};

const categories = [
  { label: '🌳 Desmatamento', key: 'Desmatamento' },
  { label: '🔥 Queimadas', key: 'Queimada' },
  { label: '🗑️ Descarte irregular de lixo', key: 'Descarte irregular de lixo' },
  { label: '💧 Poluição da água', key: 'Poluição da água' },
  { label: '🏭 Poluição do ar', key: 'Poluição do ar' },
  { label: '🦜 Ameaças à fauna e flora', key: 'Ameaças à fauna e flora' },
];

const educationTips = [
  'Reduza o uso de plástico descartável e separe corretamente seus resíduos.',
  'Apoie ações de reflorestamento e proteção das nascentes locais.',
  'Denuncie queimadas e descarte irregular assim que perceber.',
];

function Home({ reports, onOpenMap, onNewReport }: HomeProps) {
  const nearbyReports = useMemo(() => reports.slice(0, 3), [reports]);
  const statusCounts = useMemo(
    () => ({
      Enviada: 3,
      'Em análise': 2,
      Resolvida: 1,
    }),
    []
  );

  return (
    <div className="home-shell">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Bem-vindo ao Eco Maps Oitis</p>
          <h1>Preserve a natureza da sua região com ações simples e eficazes.</h1>
          <p className="hero-description">
            Encontre ocorrências, registre novas denúncias e acompanhe o impacto das ações da comunidade.
          </p>

          <div className="hero-actions">
            <button className="primary-action" onClick={onOpenMap}>
              Abrir Mapa
            </button>
            <button className="secondary-action" onClick={onNewReport}>
              Nova Denúncia
            </button>
          </div>
        </div>

        <div className="hero-card-stats">
          <div>
            <span>🌎 Região dos Oitis</span>
            <strong>12 ocorrências ativas</strong>
          </div>
          <div>
            <span>👥 Comunidade</span>
            <strong>45 participações</strong>
          </div>
        </div>
      </section>

      <section className="section-card categories-card">
        <div className="section-header">
          <h2>Categorias de denúncia</h2>
          <p>Escolha o tipo de ocorrência que você deseja acompanhar ou registrar.</p>
        </div>
        <div className="categories-grid">
          {categories.map((category) => (
            <div key={category.key} className="category-pill">
              {category.label}
            </div>
          ))}
        </div>
      </section>

      <section className="section-card grid-two">
        <div className="status-card">
          <h2>Sistema de acompanhamento</h2>
          <p>Veja como suas denúncias são monitoradas e quais já estão em resolução.</p>
          <div className="status-grid">
            {Object.entries(statusCounts).map(([label, count]) => (
              <div key={label} className="status-item">
                <span>{label}</span>
                <strong>{count}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="nearby-card">
          <h2>Ocorrências próximas</h2>
          <p>Problemas registrados próximos à sua área.</p>
          <div className="nearby-list">
            {nearbyReports.map((report) => (
              <article key={report.id} className="nearby-item">
                <span>{report.type}</span>
                <p>{report.description}</p>
                <small>{report.createdAt}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-card education-card">
        <div className="section-header">
          <h2>Educação Ambiental</h2>
          <p>Dicas para preservar a natureza e cuidar da comunidade local.</p>
        </div>
        <ul className="education-list">
          {educationTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <section className="section-card profile-card">
        <div className="section-header">
          <h2>Perfil</h2>
          <p>Histórico de denúncias e conquistas ambientais.</p>
        </div>
        <div className="profile-summary">
          <div>
            <strong>Usuário Oitis</strong>
            <span>10 denúncias registradas</span>
          </div>
          <div className="badges">
            <span>🌱 Iniciante ambiental</span>
            <span>🛡️ Comunidade engajada</span>
          </div>
        </div>
      </section>

      <nav className="bottom-nav">
        <button className="nav-item active">Início</button>
        <button className="nav-item" onClick={onOpenMap}>
          Mapa
        </button>
        <button className="nav-item" onClick={onNewReport}>
          Denúncias
        </button>
        <button className="nav-item">Educação Ambiental</button>
        <button className="nav-item">Perfil</button>
      </nav>
    </div>
  );
}

export default Home;
