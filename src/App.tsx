import { useMemo, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Login from './Login';
import Home from './Home';

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

type Report = {
  id: number;
  type: string;
  description: string;
  photoUrl?: string;
  location: { lat: number; lng: number };
  createdAt: string;
};

const initialReports: Report[] = [
  {
    id: 1,
    type: 'Desmatamento',
    description: 'Área de mata nativa com corte recente.',
    photoUrl: '',
    location: { lat: -15.7801, lng: -47.9292 },
    createdAt: '2026-06-01',
  },
  {
    id: 2,
    type: 'Queimada',
    description: 'Fumaça e fogo em terreno abandonado.',
    photoUrl: '',
    location: { lat: -15.7900, lng: -47.9000 },
    createdAt: '2026-06-05',
  },
];

function LocationMarker({ onSelect }: { onSelect: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onSelect(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [showHome, setShowHome] = useState(true);
  const [showNewReport, setShowNewReport] = useState(false);
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [type, setType] = useState('Desmatamento');
  const [description, setDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [selectedPosition, setSelectedPosition] = useState<{ lat: number; lng: number } | null>(null);

  const nextId = useMemo(() => reports.length + 1, [reports]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedPosition) {
      alert('Selecione um ponto no mapa para registrar a ocorrência.');
      return;
    }

    const newReport: Report = {
      id: nextId,
      type,
      description,
      photoUrl,
      location: selectedPosition,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setReports((prev) => [newReport, ...prev]);
    setDescription('');
    setPhotoUrl('');
    setSelectedPosition(null);
    setShowNewReport(false);
    setShowHome(true);
  };

  if (!loggedIn) {
    return <Login onSuccess={() => setLoggedIn(true)} />;
  }

  if (showHome) {
    return <Home reports={reports} onOpenMap={() => setShowHome(false)} onNewReport={() => { setShowNewReport(true); setShowHome(false); }} />;
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <header>
          <h1>Eco Maps Oitis</h1>
          <p>Registre e acompanhe ocorrências ambientais perto de você.</p>
        </header>
        <div className="sidebar-actions">
          <button className="primary-action" onClick={() => setShowHome(true)}>
            Página Inicial
          </button>
          <button className="secondary-action" onClick={() => { setShowNewReport(true); setShowHome(false); }}>
            Nova Denúncia
          </button>
        </div>

        <section className="section-card">
          <h2>Nova denúncia</h2>
          <p>Escolha o ponto no mapa, descreva o problema e envie sua contribuição.</p>
          <form onSubmit={handleSubmit}>
            <label>
              Tipo de ocorrência
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option>Desmatamento</option>
                <option>Queimada</option>
                <option>Descarte irregular de lixo</option>
                <option>Poluição</option>
                <option>Outro</option>
              </select>
            </label>

            <label>
              Descrição
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descreva o problema ambiental"
                required
              />
            </label>

            <label>
              URL da foto (opcional)
              <input
                type="url"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="https://..."
              />
            </label>

            <p className="helper-text">Clique no mapa para selecionar a localização da ocorrência.</p>
            <button type="submit">Registrar ocorrência</button>
          </form>
        </section>

        <section className="section-card">
          <h2>Educação Ambiental</h2>
          <p>
            A plataforma incentiva a conscientização e ações locais. Denúncias ajudam órgãos
            competentes a responder de forma mais rápida.
          </p>
        </section>
      </aside>

      <main className="main-content">
        <div className="map-card">
          <MapContainer center={[-15.78, -47.92]} zoom={12} scrollWheelZoom style={{ height: '100%', minHeight: 500 }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <LocationMarker onSelect={(lat, lng) => setSelectedPosition({ lat, lng })} />
            {selectedPosition && (
              <Marker position={selectedPosition} icon={defaultIcon}>
                <Popup>Localização selecionada para a ocorrência.</Popup>
              </Marker>
            )}
            {reports.map((report) => (
              <Marker key={report.id} position={[report.location.lat, report.location.lng]} icon={defaultIcon}>
                <Popup>
                  <strong>{report.type}</strong>
                  <p>{report.description}</p>
                  <p>
                    <small>{report.createdAt}</small>
                  </p>
                  {report.photoUrl ? (
                    <img src={report.photoUrl} alt="Anexo" className="popup-image" />
                  ) : null}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <section className="section-card report-list">
          <h2>Ocorrências recentes</h2>
          {reports.map((report) => (
            <article key={report.id} className="report-item">
              <div>
                <span className="report-type">{report.type}</span>
                <time>{report.createdAt}</time>
              </div>
              <p>{report.description}</p>
              <p className="report-coordinates">
                Lat {report.location.lat.toFixed(5)}, Lng {report.location.lng.toFixed(5)}
              </p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
