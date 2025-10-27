'use client';

import { useEffect, useState } from 'react';
import '../../styles/styles.css';

// Clave de localStorage para guardar la nota
const STORAGE_KEY = 'rpg_nota_secreta';

export default function Notas() {
  // Estado para el texto en el textarea (editable)
  const [notaTexto, setNotaTexto] = useState('');
  // Estado para mostrar la nota guardada (después de cargarla de localStorage)
  const [notaGuardada, setNotaGuardada] = useState('— Sin notas vitales grabadas aún.');

  // 1. Cargar la nota de localStorage al montar el componente
  useEffect(() => {
    const savedNote = localStorage.getItem(STORAGE_KEY);
    if (savedNote) {
      // Actualiza ambos estados para que la nota aparezca en el textarea y en la sección "Guardada"
      setNotaTexto(savedNote);
      setNotaGuardada(savedNote);
    }
  }, []); // Se ejecuta solo una vez al montar

  // 2. Guardar la nota actual en localStorage
  const handleGuardarNota = () => {
    // Si el textarea está vacío, simplemente salimos o borramos la entrada.
    if (!notaTexto.trim()) {
        handleBorrarNota();
        return;
    }
    
    localStorage.setItem(STORAGE_KEY, notaTexto);
    setNotaGuardada(notaTexto);
    alert('✅ Papiro grabado con éxito.');
  };

  // 3. Borrar la nota de localStorage y limpiar los estados
  const handleBorrarNota = () => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm("¿Estás seguro de que quieres rasgar el papiro y borrar la nota guardada?")) {
        localStorage.removeItem(STORAGE_KEY);
        setNotaTexto(''); // Limpia el textarea
        setNotaGuardada('— Sin notas vitales grabadas aún.'); // Limpia la visualización
        alert('🗑️ Papiro rasgado y borrado.');
    }
  };


  return (
    <div className="rpg-container">
      {/* HEADER */}
      <header className="navbar rpg-header compact-header"> 
        <div className="header-group-left"> 
          <div className="brand">
            <img src="/rpg_icon.png" alt="Logo de Gremio" className="logo rpg-icon" />
            <span className="brand-title">Diario de Aventuras</span>
          </div>
          <nav className="menu rpg-menu compact-menu"> 
            <ul className="rpg-nav-list">
              <li className="rpg-nav-item"><a href="/" className="rpg-link">Punto Base</a></li>
              <li className="rpg-nav-item"><a href="/reloj" className="rpg-link">Cronómetro Mágico</a></li>
              <li className="rpg-nav-item"><a href="/agenda" className="rpg-link">Libro de Misiones</a></li>
              <li className="rpg-nav-item"><a href="/clima" className="rpg-link">Oráculo del Clima</a></li>
              {/* Active class aquí */}
              <li className="rpg-nav-item"><a href="/notas" className="rpg-link active">Papiro de Notas</a></li>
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

      {/* MAIN CONTENT: Área de Notas */}
      <main className="main rpg-main-content">
        <section className="panel rpg-window rpg-scroll">
          <h2>📋 Papiro de Notas</h2>
          
          {/* Textarea controlado por el estado notaTexto */}
          <textarea 
            id="notaTexto" 
            placeholder="Escribe tu fórmula secreta o coordenadas del tesoro..." 
            className="rpg-textarea"
            value={notaTexto}
            onChange={(e) => setNotaTexto(e.target.value)}
          ></textarea>
          
          <div className="form-inline rpg-form-inline space-between">
            <button 
              id="guardarNota" 
              className="btn primary rpg-button full-width"
              onClick={handleGuardarNota}
            >
                Grabar Papiro
            </button>
            <button 
              id="borrarNota" 
              className="btn danger rpg-button full-width"
              onClick={handleBorrarNota}
            >
                Rasgar Papiro
            </button>
          </div>
          
          <h3>Inscripción Guardada</h3>
          {/* Muestra el contenido de la nota guardada */}
          <p id="notaGuardada" className="saved-note rpg-display-box">
            {notaGuardada}
          </p>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="rpg-footer">
        <div className="rpg-gold-display">
            <span className="rpg-label">Clase de Papiro: </span>
            <span className="rpg-value">Local Storage</span>
        </div>
        <div className="rpg-message-box">
            <p>Guarda tus secretos y planos de mazmorras aquí.</p>
        </div>
      </footer>
    </div>
  );
}