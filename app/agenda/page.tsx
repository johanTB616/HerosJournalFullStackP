'use client';

import { useEffect, useState } from 'react';
import '../../styles/styles.css';

// 1. DEFINICIÓN DEL TIPO (INTERFACE)
// Esto le dice a TypeScript qué propiedades tiene un objeto Mision.
interface Mision {
  id: number;
  fecha: string;
  hora: string;
  descripcion: string;
  completada: boolean;
}

// Clave de localStorage para guardar las misiones
const STORAGE_KEY = 'rpg_misiones';

// Función auxiliar para obtener las misiones de localStorage
// Nota: Ahora TypeScript sabe que devuelve un array de Mision[]
const loadMisionesFromStorage = (): Mision[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    // Asumimos que lo guardado es un array de Mision
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error("Error al cargar misiones de localStorage:", e);
    return [];
  }
};

// Función auxiliar para guardar las misiones
const saveMisionesToStorage = (misiones: Mision[]) => {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(misiones));
  } catch (e) {
    console.error("Error al guardar misiones:", e);
  }
};


export default function Agenda() {
  // 2. USO DE TIPOS EN useState
  // Se define que el estado es un array de objetos Mision: useState<Mision[]>
  const [misiones, setMisiones] = useState<Mision[]>([]);
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [descripcion, setDescripcion] = useState('');

  // ... (Resto de useEffects y funciones son correctos)

  // 1. Cargar misiones al montar
  useEffect(() => {
    setMisiones(loadMisionesFromStorage());
  }, []);

  // 2. Guardar misiones cada vez que cambien
  useEffect(() => {
    saveMisionesToStorage(misiones);
  }, [misiones]);

  // 3. Manejar el envío del formulario
  const handleAddMision = (e: React.FormEvent) => { // Se añade el tipo de evento
    e.preventDefault();

    if (!fecha || !hora || !descripcion.trim()) {
      alert("Debes llenar todos los campos de la misión.");
      return;
    }

    // Se asegura que el nuevo objeto cumple con la interfaz Mision
    const nuevaMision: Mision = { 
      id: Date.now(),
      fecha,
      hora,
      descripcion: descripcion.trim(),
      completada: false,
    };

    setMisiones((prev) => [nuevaMision, ...prev]);
    
    setFecha('');
    setHora('');
    setDescripcion('');
  };

  // 4. Alternar estado completada
  const toggleCompletada = (id: number) => { // Se añade el tipo al ID
    setMisiones((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, completada: !m.completada } : m
      )
    );
  };

  // 5. Eliminar misión
  const deleteMision = (id: number) => { // Se añade el tipo al ID
    if (confirm("¿Estás seguro de que quieres cancelar esta misión?")) {
      setMisiones((prev) => prev.filter((m) => m.id !== id));
    }
  };

  const misionesPendientes = misiones.filter((m) => !m.completada).length;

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
              <li><a href="/" className="rpg-link">Punto Base</a></li>
              <li><a href="/reloj" className="rpg-link">Cronómetro Mágico</a></li>
              <li><a href="/agenda" className="rpg-link active">Libro de Misiones</a></li>
              <li><a href="/clima" className="rpg-link">Oráculo del Clima</a></li>
              <li><a href="/notas" className="rpg-link">Papiro de Notas</a></li>
            </ul>
          </nav>
        </div>
        <div className="controls rpg-controls">
          <ul className="rpg-auth-list">
            <li><a href="/registrer" className="rpg-link rpg-button auth-button">REGISTRO</a></li>
            <li><a href="/login" className="rpg-link rpg-button auth-button">LOGIN</a></li>
          </ul>
          <button id="cambio_tema" className="toggle rpg-lever">
            <span className="circle"></span>
            <span className="gold-text">MODO</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main rpg-main-content">
        <section className="panel rpg-window rpg-quest-log">
          <h2>🗓️ Libro de Misiones</h2>

          <form onSubmit={handleAddMision} className="form-grid rpg-form">
            <input
              required
              id="fecha"
              type="date"
              className="rpg-input"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              aria-label="Fecha de la misión"
            />
            <input
              required
              id="hora"
              type="time"
              className="rpg-input"
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              aria-label="Hora de la misión"
            />
            <input
              required
              id="descripcion"
              type="text"
              placeholder="Descripción de la Misión"
              className="rpg-input"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              aria-label="Descripción de la Misión"
            />
            <button type="submit" className="btn primary rpg-button full-width">
              Aceptar Misión
            </button>
          </form>

          <h3>Eventos y Misiones Guardadas ({misionesPendientes} pendientes)</h3>

          <ul id="listaEventos" className="list rpg-list-container">
            {misiones.length === 0 ? (
              <li className="rpg-list-item rpg-flavor-text">
                No tienes misiones asignadas. ¡Regresa al gremio!
              </li>
            ) : (
              misiones.map((m) => (
                <li
                  key={m.id}
                  className={`rpg-list-item ${m.completada ? 'completed' : ''}`}
                >
                  <span className="mision-info">
                    <strong>[{m.fecha} @ {m.hora}]</strong> {m.descripcion}
                  </span>
                  <div className="mision-controls">
                    <button
                      className={`btn btn-small ${m.completada ? 'secondary' : 'primary'}`}
                      onClick={() => toggleCompletada(m.id)}
                      aria-label={m.completada ? 'Marcar como pendiente' : 'Completar misión'}
                    >
                      {m.completada ? 'Reabrir' : 'Completar'}
                    </button>
                    <button
                      className="btn danger btn-small"
                      onClick={() => deleteMision(m.id)}
                      aria-label="Eliminar misión"
                    >
                      ❌
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="rpg-footer">
        <div className="rpg-gold-display">
          <span className="rpg-label">Misiones Pendientes: </span>
          <span className="rpg-value">{misionesPendientes}</span>
        </div>
        <div className="rpg-message-box">
          <p>Una planificación adecuada garantiza la victoria en el campo de batalla.</p>
        </div>
      </footer>
    </div>
  );
}