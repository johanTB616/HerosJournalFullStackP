'use client';

// IMPORTANTE: Ajusta esta ruta si es necesario
import '../styles/styles.css';


export default function Home() {
  return (
    <div className="rpg-container">
      {/* HEADER: Simula una barra de menú de juego/panel de comando, ahora compacta */}
      <header className="navbar rpg-header compact-header"> 
        
        {/* GRUPO IZQUIERDO: Marca y Menú principal */}
        <div className="header-group-left"> 
            <div className="brand">
                <img src="/rpg_icon.png" alt="Logo de Gremio" className="logo rpg-icon" />
                <span className="brand-title">Diario de Aventuras</span>
            </div>

            {/* 1. NAV MENU PRINCIPAL: Botones de navegación del proyecto (Ahora más compacto) */}
            <nav className="menu rpg-menu compact-menu"> 
                <ul className="rpg-nav-list">
                    <li className="rpg-nav-item"><a href="#PuntoBase" className="rpg-link active">Punto Base</a></li>
                    <li className="rpg-nav-item"><a href="/reloj" className="rpg-link">Cronómetro Mágico</a></li>
                    <li className="rpg-nav-item"><a href="/agenda" className="rpg-link">Libro de Misiones</a></li>
                    <li className="rpg-nav-item"><a href="/clima" className="rpg-link">Oráculo del Clima</a></li>
                    <li className="rpg-nav-item"><a href="/notas" className="rpg-link">Papiro de Notas</a></li>
                </ul>
            </nav>
        </div>

        {/* 2. GRUPO DERECHO: Controles y Autenticación */}
        <div className="controls rpg-controls">
            {/* GRUPO DE REGISTRO/LOGIN */}
            <ul className="rpg-auth-list">
                <li className="rpg-nav-item"><a href="/registrer" className="rpg-link rpg-button auth-button">REGISTRO</a></li>
                <li className="rpg-nav-item"><a href="/login" className="rpg-link rpg-button auth-button">LOGIN</a></li>
            </ul>
            
            {/* BOTÓN DE CAMBIO DE TEMA */}
            <button id="cambio_tema" className="toggle rpg-lever">
                <span className="circle"></span>
                <span className="gold-text">MODO</span>
            </button>
        </div>
      </header>
      
      {/* MAIN CONTENT: Estilo de 'Diario' o 'Ventana de Inventario/Estado' */}
      <main className="main rpg-main-content">
        
        {/* HERO SECTION: Similar a la 'pantalla de estado' principal */}
        <section id="PuntoBase" className="hero rpg-window rpg-status-window">
          <h1>Panel de Comando — Herramientas del Aventurero</h1>
          <p className="lead">Un registro de utilidades arcanas para planificar tu próxima travesía: hora, misiones, clima y notas secretas.</p>
        </section>

        <hr className="rpg-divider" />

        {/* SECTION: ¿Por qué? - Estilo de 'Instrucciones del Gremio' */}
        <section className="why rpg-window rpg-info-scroll">
          <h2>¿Por qué este proyecto es una Buena Forja?</h2>
          <ul className="rpg-list">
            <li><strong><span className="rpg-stat-name">Aprendizaje Completo:</span></strong> Dominio de DOM, Artefactos API (Open-Meteo), Archivos de Saber Local y Estructuras Modulares.</li>
            <li><strong><span className="rpg-stat-name">Útil en la Práctica:</span></strong> El registro de Misiones y el Oráculo te preparan para cualquier desafío.</li>
            <li><strong><span className="rpg-stat-name">Escalable:</span></strong> Puede ser mejorado con Backend de Sincronización o Avisos Mágicos.</li>
            <li><strong><span className="rpg-stat-name">Diseño Atractivo:</span></strong> Interfaz forjada en el acero oscuro con grabados de energía arcana.</li>
            <li><strong><span className="rpg-stat-name">Accesible:</span></strong> Navegación rápida y apta para viajeros experimentados.</li>
          </ul>
          <p className="rpg-flavor-text">Empieza a forjar tu equipo: cambia runas, añade íconos o convierte el Libro de Misiones en un Registro de Gremio.</p>
        </section>

        <hr className="rpg-divider" />

        {/* SECTION: Quicklinks - Estilo de 'Selección de Portal' */}
        <section className="quicklinks rpg-window rpg-quick-menu">
          <h3>Acceso Rápido a Portales</h3>
          <p className="rpg-flavor-text">(Recuerda aventurero, debes **registrarte primero** para acceder a todas las funciones.)</p>
          
          <div className="cards rpg-card-grid">
            
            {/* 1. Cronómetro Mágico */}
            <a className="card rpg-button large-button" href="/reloj">
                <span className="portal-title">Cronómetro Mágico</span>
                <span className="portal-description">Mide el tiempo con precisión arcana. Ideal para la gestión de ciclos de descanso y trabajo.</span>
            </a>
            
            {/* 2. Libro de Misiones */}
            <a className="card rpg-button large-button" href="/agenda">
                <span className="portal-title">Libro de Misiones</span>
                <span className="portal-description">Gestiona y organiza tus tareas como misiones. Lleva un registro de tu progreso en el gremio.</span>
            </a>
            
            {/* 3. Oráculo del Clima */}
            <a className="card rpg-button large-button" href="/clima">
                <span className="portal-title">Oráculo del Clima</span>
                <span className="portal-description">Consulta los augurios meteorológicos antes de partir. No viajes en medio de una tormenta.</span>
            </a>
            
            {/* 4. Papiro de Notas */}
            <a className="card rpg-button large-button" href="/notas">
                <span className="portal-title">Papiro de Notas</span>
                <span className="portal-description">Apunta fórmulas secretas, coordenadas o cualquier información vital que encuentres en tus viajes.</span>
            </a>
            
          </div>
        </section>
      </main>

      {/* FOOTER: Similar a una barra de estado o información de Gold (G) */}
      <footer className="rpg-footer">
        <div className="rpg-gold-display">
            <span className="rpg-label">Gold (G): </span>
            <span className="rpg-value">999999</span>
        </div>
        <div className="rpg-message-box">
            <p>Este es tu panel base. ¡Revisa tu inventario y prepárate para la aventura!</p>
        </div>
      </footer>
    </div>
  );
}