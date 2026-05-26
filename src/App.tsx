import React from 'react';
import './App.css';

const NUA_LOGO_SRC = '/images/logo-nua.png';
const BANC_LOGO_SRC = '/images/logo-banc-aliments.png';
const HERO_IMAGE_SRC = '/images/playa-bogatell.jpg';
const VOLLEY_IMAGE_SRC = '/images/voley-femenino.jpg';
const FOOD_IMAGE_SRC = '/images/comida-no-perecedera.jpg';

const FOOD_REQUIREMENT_KG = 3;
const MAX_VOLLEY_PARTICIPANTS = 40;
const MAX_VOLLEY_TEAMS = 10;
const PLAYERS_PER_TEAM = 4;

const volleyballLevelOptions = [
  'Principiante',
  'Medio',
  'Medio alto',
  'Alto',
];

export default function App() {
  const scrollToForm = () => {
    document
      .getElementById('inscripcion')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="page">
      <header className="site-header">
        <div className="header-inner">
          <a href="#inicio" className="logo-link" aria-label="Ir al inicio de NÜA">
            <img src={NUA_LOGO_SRC} alt="Logotipo de NÜA Movement" className="header-logo" />
          </a>

          <p className="header-slogan">vibra, conecta y ayuda</p>

          <button type="button" onClick={scrollToForm} className="header-cta">
            Inscríbete ahora
          </button>
        </div>
      </header>

      <section id="inicio" className="hero-section">
        <img src={HERO_IMAGE_SRC} alt="Playa del Bogatell en Barcelona" className="hero-bg" />
        <div className="hero-overlay" />

        <div className="container hero-grid">
          <div className="hero-content">
            <img src={NUA_LOGO_SRC} alt="Logotipo de NÜA Movement" className="hero-logo" />

            <div className="badge">
              Primer evento · En colaboración con Banc dels Aliments
            </div>

            <h1 className="hero-title-rounded">vibra, conecta y ayuda</h1>

            <p>
              Torneo mixto de vóley playa en Barcelona. 10 equipos, 4 personas
              por equipo y un propósito solidario: convertir el deporte en ayuda
              real.
            </p>

            <div className="hero-actions">
              <button type="button" onClick={scrollToForm} className="main-cta">
                Quiero mi plaza ahora →
              </button>
              <div className="food-pill">🥫 Tu entrada son 3 kg de comida</div>
            </div>
          </div>

          <div className="hero-card">
            <img src={VOLLEY_IMAGE_SRC} alt="Personas jugando vóley playa" />
            <div className="hero-card-overlay" />
            <div className="hero-card-top">
              <span>14 JUN 2026</span>
              <span>BOGATELL</span>
            </div>
            <div className="hero-card-bottom">
              <span className="mini-badge">
                Torneo mixto · 10 equipos · 40 participantes
              </span>
              <h2>Arena, vóley y solidaridad en la misma jugada.</h2>
              <div className="mini-grid">
                <span>Comunidad</span>
                <span>Deporte</span>
                <span>Solidaridad</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container about-grid">
          <div>
            <span className="section-kicker">¿Qué es NÜA?</span>
            <h2>Una comunidad deportiva con impacto social.</h2>
            <p>
              NÜA es una comunidad nacida en el programa Talento Joven 2026 de
              Phimister's Business School. Su misión es conectar a las personas
              a través del deporte al aire libre y el compromiso social,
              generando bienestar, comunidad e impacto real en nuestra ciudad.
            </p>
          </div>

          <div className="pillars-grid">
            <Pillar
              icon="🤝"
              title="COMUNIDAD"
              text="Conexiones genuinas y participación activa en nuestro entorno local."
            />
            <Pillar
              icon="🏐"
              title="DEPORTE"
              text="Vóley playa, vida activa y bienestar frente al mar."
            />
            <Pillar
              icon="💙"
              title="SOLIDARIDAD"
              text="Apoyo directo a las familias que más lo necesitan en nuestra ciudad."
            />
          </div>
        </div>
      </section>

      <section className="details-section">
        <img src={VOLLEY_IMAGE_SRC} alt="Mujeres jugando vóley playa" className="details-bg" />
        <div className="details-overlay" />

        <div className="container details-content">
          <div className="section-center">
            <span className="section-kicker blue">Detalles del evento</span>
            <h2>Todo lo que necesitas saber.</h2>
          </div>

          <div className="details-grid">
            <DetailCard icon="📅" title="Cuándo" text="Domingo 14 de junio de 2026." />
            <DetailCard icon="⏰" title="Horario" text="Desde las 08:30 h (Registro y pesaje) hasta las 15:00 h." />
            <DetailCard icon="📍" title="Dónde" text="Playa del Bogatell, Barcelona." />
            <DetailCard
              icon="🏆"
              title="Formato"
              text={`Torneo mixto de vóley playa. ${MAX_VOLLEY_TEAMS} equipos de ${PLAYERS_PER_TEAM} personas.`}
            />
          </div>

          <div className="agenda-box">
            <h3>Agenda del día</h3>
            <AgendaItem time="08:30 h" text="Bienvenida, registro de participantes y recogida de alimentos." />
            <AgendaItem time="09:00 h" text="Presentación del torneo, explicación de normas y formación de equipos." />
            <AgendaItem time="09:30 h" text="Inicio del Torneo Mixto de Vóley Playa." />
          </div>
        </div>
      </section>

      <section className="ticket-section">
        <div className="container ticket-card">
          <div className="ticket-visual">
            <img
              src={FOOD_IMAGE_SRC}
              alt="Alimentos no perecederos para donar"
              className="food-image"
            />
            <span>3 kg = tu entrada</span>
          </div>

          <div className="ticket-content">
            <span className="section-kicker">El “ticket solidario”</span>
            <h2>Tu entrada son 3 kg de comida.</h2>
            <p>
              El evento es 100% gratuito en dinero. Para participar, el único
              requisito es traer físicamente un mínimo de 3 kg de alimentos no
              perecederos el día del evento, preferiblemente aceite de oliva,
              legumbres cocidas, leche entera o conservas.
            </p>

            <div className="banc-box">
              <p>
                El 100% de los alimentos recaudados se entregará de forma
                transparente al Banc dels Aliments de Barcelona.
              </p>
              <img src={BANC_LOGO_SRC} alt="Logotipo Banc dels Aliments" />
            </div>
          </div>
        </div>
      </section>

      <section className="collab-section">
        <div className="container collab-card">
          <div>
            <span className="section-kicker">Colaboración solidaria</span>
            <h2>
              Nuestro primer evento será en colaboración con el Banc dels
              Aliments.
            </h2>
            <p>
              NÜA nace con una idea sencilla: reunir personas alrededor del
              deporte y transformar esa energía en ayuda directa para quienes
              más lo necesitan.
            </p>
          </div>
          <img src={BANC_LOGO_SRC} alt="Logotipo Banc dels Aliments" />
        </div>
      </section>

      <section id="inscripcion" className="form-section">
        <div className="container form-grid">
          <div className="form-intro">
            <span className="section-kicker">Inscripción oficial</span>
            <h2>Asegura tu plaza.</h2>

            <div className="feature-list">
              <Feature
                title="¡Plazas muy limitadas!"
                text={`El torneo está estrictamente acotado a ${MAX_VOLLEY_TEAMS} equipos (${MAX_VOLLEY_PARTICIPANTS} participantes) para garantizar la calidad de la competición.`}
              />
              <Feature
                title="Equipos equilibrados."
                text="No se inscriben equipos cerrados. Organizaremos los equipos según el nivel de cada participante."
              />
              <Feature
                title="Acceso solidario."
                text={`Recuerda traer un mínimo de ${FOOD_REQUIREMENT_KG} kg de alimentos no perecederos el día del evento.`}
              />
            </div>
          </div>

          <form className="registration-form">
            <FormField label="Nombre y Apellidos" type="text" />
            <FormField label="Correo electrónico" type="email" />
            <FormField label="Teléfono de contacto" type="tel" />

            <label className="field">
              <span>¿Cuál es tu nivel de vóley playa?</span>
              <select required>
                <option value="">Selecciona tu nivel</option>
                {volleyballLevelOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="checkbox-field">
              <input required type="checkbox" />
              <span>
                Me comprometo a traer un mínimo de {FOOD_REQUIREMENT_KG} kg de
                alimentos no perecederos el domingo 14 de junio para validar mi
                acceso.
              </span>
            </label>

            <button type="submit" className="submit-btn">
              Enviar inscripción solidaria →
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <img src={NUA_LOGO_SRC} alt="Logotipo de NÜA Movement" />
            <p>
              NÜA es una iniciativa impulsada por el equipo de Talento Joven
              2026 en Phimister's Business School, en colaboración con el Banc
              dels Aliments de Barcelona. Evento con impacto ambiental cero.
            </p>
          </div>
          <img src={BANC_LOGO_SRC} alt="Logotipo Banc dels Aliments" />
        </div>
      </footer>
    </main>
  );
}

function Pillar({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="pillar-card">
      <div className="pillar-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function DetailCard({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="detail-card">
      <div className="detail-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function AgendaItem({ time, text }: { time: string; text: string }) {
  return (
    <div className="agenda-item">
      <strong>{time}</strong>
      <p>{text}</p>
    </div>
  );
}

function Feature({ title, text }: { title: string; text: string }) {
  return (
    <div className="feature-item">
      <span>✓</span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

function FormField({ label, type }: { label: string; type: string }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} required />
    </label>
  );
}