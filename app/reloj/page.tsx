'use client';

import { useEffect, useState } from 'react';
// IMPORTANTE: Ajusta esta ruta si es necesario
import '../../styles/styles.css';

export default function Reloj() {
  // 1. Hook de estado para almacenar la hora actual como una cadena de texto.
  const [horaActual, setHoraActual] = useState('--:--:--');

  // 2. useEffect para manejar el ciclo de vida y el intervalo.
  useEffect(() => {
    // Función central para actualizar la hora.
    const updateTime = () => {
      const ahora = new Date();
      // Usamos toLocaleTimeString() para replicar la lógica de tu JS original.
      setHoraActual(ahora.toLocaleTimeString());
    };

    // Llamamos la función una vez inmediatamente para mostrar la hora sin esperar 1 segundo.
    updateTime();

    // Configura el intervalo para llamar a updateTime cada 1000 ms (1 segundo).
    const intervalId = setInterval(updateTime, 1000);

    // Función de limpieza: Se ejecuta cuando el componente se desmonta (sale de la página).
    // Esto es crucial para detener el intervalo y evitar fugas de memoria.
    return () => {
      clearInterval(intervalId);
    };
  }, []); // El array vacío asegura que este efecto se ejecute solo una vez al montar.

  return (
    <div className="rpg-container">
      {/* HEADER: Se mantiene la estructura compacta del Home.js */}
      <header className="navbar rpg-header compact-header"> 
        <div className="header-group-left"> 
          <div className="brand">
            {/* Asegúrate de que esta ruta de imagen sea correcta, ejemplo: /rpg_icon.png en la carpeta /public */}
            <img src="/rpg_icon.png" alt="Logo de Gremio" className="logo rpg-icon" />
            <span className="brand-title">Diario de Aventuras</span>
          </div>
          <nav className="menu rpg-menu compact-menu"> 
            <ul className="rpg-nav-list">
              <li className="rpg-nav-item"><a href="/" className="rpg-link">Punto Base</a></li>
              {/* Active class aquí */}
              <li className="rpg-nav-item"><a href="/reloj" className="rpg-link active">Cronómetro Mágico</a></li>
              <li className="rpg-nav-item"><a href="/agenda" className="rpg-link">Libro de Misiones</a></li>
              <li className="rpg-nav-item"><a href="/clima" className="rpg-link">Oráculo del Clima</a></li>
              <li className="rpg-nav-item"><a href="/notas" className="rpg-link">Papiro de Notas</a></li>
            </ul>
          </nav>
        </div>
        <div className="controls rpg-controls">
          <ul className="rpg-auth-list">
            <li className="rpg-nav-item"><a href="/registrer" className="rpg-link rpg-button auth-button">REGISTRO</a></li>
            <li className="rpg-nav-item"><a href="/login" className="rpg-link rpg-button auth-button">LOGIN</a></li>
          </ul>
          <button id="cambio_tema" className="toggle rpg-lever">
            <span className="circle"></span>
            <span className="gold-text">MODO</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT: Área del Reloj */}
      <main className="main rpg-main-content">
        <section className="panel center rpg-window rpg-stat-window">
          <h2>⏰ Cronómetro Mágico en Vivo</h2>
          {/* 3. Muestra la horaActual del estado de React */}
          <p id="reloj-large" className="reloj-large">{horaActual}</p> 
          <p className="info rpg-flavor-text">Hora local del navegador. Actualiza cada segundo de la dimensión actual.</p>
        </section>
      </main>

      {/* FOOTER: Barra de estado */}
      <footer className="rpg-footer">
        <div className="rpg-gold-display">
            <span className="rpg-label">Gold (G): </span>
            <span className="rpg-value">999999</span>
        </div>
        <div className="rpg-message-box">
            <p>El tiempo es un recurso valioso. Úsalo sabiamente, aventurero.</p>
        </div>
      </footer>
    </div>
  );
}