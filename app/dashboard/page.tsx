'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface UserData {
  heroName: string;
  email: string;
}

const tools = [
  { name: 'Cronómetro Mágico', description: 'Mide el tiempo de tus misiones.', href: '/reloj' },
  { name: 'Libro de Misiones', description: 'Registra tus objetivos y tareas.', href: '/agenda' },
  { name: 'Oráculo del Clima', description: 'Consulta el clima de tu travesía.', href: '/clima' },
  { name: 'Papiro de Notas', description: 'Guarda tus secretos y estrategias.', href: '/notas' },
];

const Dashboard = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedHeroName = localStorage.getItem('userHeroName');
    const storedEmail = localStorage.getItem('userEmail');

    if (storedHeroName && storedEmail) {
      setUser({ heroName: storedHeroName, email: storedEmail });
    }
    setIsLoading(false);
  }, []);

  const handleExit = () => {
    localStorage.removeItem('userHeroName');
    localStorage.removeItem('userEmail');
    router.push('/');
  };
    
  // 🚀 NUEVA FUNCIÓN: Redirigir a la página de eliminación
  const handleDeleteAccount = () => {
    // Redirige a la URL personalizada de eliminación de cuenta
    router.push('/eliminar-cuenta'); 
  };

  if (isLoading || !user) {
    return (
      <div className="rpg-container flex items-center justify-center min-h-screen">
        <p className="rpg-stat-name text-xl font-mono">
          {isLoading ? 'Cargando Ficha del Héroe...' : '¡ACCESO DENEGADO!'}
        </p>
      </div>
    );
  }

  return (
    <div className="rpg-container relative min-h-screen rpg-background-dashboard">
      <div className="absolute inset-0 bg-black opacity-30 z-0"></div>

      <div className="relative z-10">
        {/* HEADER */}
        <header className="dashboard-header">
          <h1 className="dashboard-title">DIARIO DE AVENTURAS</h1>

          <div className="flex flex-wrap items-center gap-4 justify-end text-sm">
            <span className="font-semibold text-yellow-400">
              Aventurero/a: <span className="rpg-value">{user.heroName}</span>
            </span>

            <button
              onClick={() => router.push('/actualizar-datos')}
              className="rpg-button"
              style={{
                backgroundColor: '#383838',
                borderColor: '#8a2be2',
                color: '#ffd700',
              }}
            >
              <SettingsIcon />
              Ajustes de Ficha
            </button>
            
            {/* 🚀 NUEVO BOTÓN: Eliminar Cuenta (con estilo de peligro) */}
            <button
              onClick={handleDeleteAccount}
              className="rpg-button"
              style={{
                backgroundColor: '#8b0000', // Rojo oscuro para peligro
                borderColor: '#ff4500', // Borde naranja/rojo
                color: '#ffffff',
                fontWeight: 'bold'
              }}
            >
              <SkullIcon />
              Revocar Ficha
            </button>

            <button onClick={handleExit} className="rpg-button">
              <ExitIcon />
              Salir
            </button>
          </div>
        </header>

        {/* MAIN */}
        <main className="rpg-main-content">
          <section className="text-center mb-10">
            <h2 className="dashboard-section-title">Panel de Comando</h2>
            <p className="dashboard-subtitle mt-2">
              Utiliza tus herramientas mágicas para tus próximas aventuras.
            </p>
          </section>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {tools.map((tool) => (
              <a key={tool.name} href={tool.href} className="tool-card compact-tool-card">
                <div className="tool-icon compact-icon">
                  {tool.name.includes('Cronómetro') && <ClockIcon />}
                  {tool.name.includes('Misiones') && <BookOpenIcon />}
                  {tool.name.includes('Clima') && <CloudSunIcon />}
                  {tool.name.includes('Notas') && <StickyNoteIcon />}
                </div>
                <h3 className="tool-card-title compact-title">{tool.name}</h3>
                <p className="tool-card-description compact-description">{tool.description}</p>
              </a>
            ))}
          </div>
        </main>

        {/* FOOTER */}
        <footer className="rpg-footer">
          <div className="rpg-message-box">
            <p>Gremio de Protectores © 2025 | Sistema de Alistamiento de Aventurero</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;

/* --- ICONOS SVG --- */
const SkullIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="w-4 h-4">
      <path d="M10 13a2 2 0 0 0 2 2a2 2 0 0 0 2-2M2 7C2 4.2 4.2 2 7 2h10c2.8 0 5 2.2 5 5v10c0 2.8-2.2 5-5 5H7c-2.8 0-5-2.2-5-5V7zm3 0v10h14V7H5z" />
    </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="w-8 h-8 mx-auto">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const BookOpenIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="w-8 h-8 mx-auto">
    <path d="M2 3h20v18H2z" />
  </svg>
);

const CloudSunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="w-8 h-8 mx-auto">
    <circle cx="7" cy="12" r="3" />
    <path d="M17 12a5 5 0 0 0-10 0h10z" />
  </svg>
);

const StickyNoteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="w-8 h-8 mx-auto">
    <rect x="4" y="3" width="16" height="18" rx="2" ry="2" />
  </svg>
);

const ExitIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="w-4 h-4">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const SettingsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="w-4 h-4">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.43 1.43 0 0 0 .2-1.3l.6-3c.2-.9-.4-1.9-1.3-2.1l-3-.6a1.43 1.43 0 0 0-1.3-.2l-3 .6c-.9.2-1.9-.4-2.1-1.3l-.6-3a1.43 1.43 0 0 0-.2-1.3l-3-.6c-.9-.2-1.9.4-2.1 1.3l-.6 3a1.43 1.43 0 0 0-.2 1.3l.6 3c.2.9-.4 1.9-1.3 2.1l-3 .6a1.43 1.43 0 0 0-.2 1.3l.6 3c.2.9.4 1.9 1.3 2.1l3 .6a1.43 1.43 0 0 0 1.3.2l3-.6c.9-.2 1.9-.4 2.1-1.3l.6-3c.2-.9-.4-1.9-1.3-2.1l-3-.6z" />
  </svg>
);