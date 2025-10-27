'use client';

import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

import '../../styles/recuperarpass.css';
import '../../styles/styles.css';

// Interfaz para el estado del formulario
interface FormData {
  email: string;
  newPassword: string;
  confirmNewPassword: string;
}

// Interfaz para el estado de la respuesta
interface ApiResponse {
  message: string;
  isError: boolean;
  redirecting?: boolean;
}

const API_ROUTE = '/api/recuperar-passwords';

export default function RecuperarPasswordPage() {
  const router = useRouter();

  const [formData, setFormData] = useState<FormData>({
    email: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // --- Íconos SVG (Mantenidos) ---
  const KeyIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ marginRight: '5px' }}
    >
      <path d="M12 15h.01" />
      <path d="M12 2v4" />
      <path d="M12 22v-4" />
      <path d="M4.93 4.93l2.83 2.83" />
      <path d="M16.24 16.24l2.83 2.83" />
      <path d="M2 12h4" />
      <path d="M18 12h4" />
      <path d="M4.93 19.07l2.83-2.83" />
      <path d="M16.24 7.76l2.83-2.83" />
    </svg>
  );

  const ArrowRightIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );

  // --- Efecto Dark Mode (Mantenido) ---
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResponse(null);
    setIsLoading(true);

    if (formData.newPassword !== formData.confirmNewPassword) {
      setResponse({
        message: 'Las Runas Secretas no coinciden.',
        isError: true,
      });
      setIsLoading(false);
      return;
    }

    let success = false;

    try {
      const res = await axios.put(API_ROUTE, {
        email: formData.email,
        newPassword: formData.newPassword,
      });

      setResponse({
        message:
          res.data.message ||
          'Sello de Acceso actualizado con éxito. Redirigiendo...',
        isError: false,
        redirecting: true,
      });
      success = true;

      setTimeout(() => {
        router.push('/login');
      }, 2000);

      setFormData({
        email: formData.email,
        newPassword: '',
        confirmNewPassword: '',
      });
    } catch (error) {
      let errorMessage = 'Fallo al contactar al Oráculo del Servidor.';
      let status = 500;

      if (axios.isAxiosError(error) && error.response) {
        const serverData = error.response.data;
        errorMessage = serverData.message || errorMessage;
        status = error.response.status;

        if (status === 404) {
          errorMessage = 'Correo Arcano no encontrado. ¡Verifica tu ficha!';
        }
      }

      setResponse({
        message: `Error (${status}): ${errorMessage}`,
        isError: true,
      });
    } finally {
      if (!success) {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="rpg-container rpg-background-recuperar">
      {/* --- HEADER --- */}
      <header className="navbar rpg-header compact-header">
        <div className="header-group-left">
          <div className="brand">
            <a href="/">
              <img
                className="logo rpg-icon"
                src="/rpg_icon.png"
                alt="Logo de Gremio"
              />
            </a>
            <span className="brand-title">Recuperar Sello</span>
          </div>
          <nav className="menu rpg-menu compact-menu">
            <ul className="rpg-nav-list">
              <li className="rpg-nav-item">
                <a href="/" className="rpg-link">
                  Punto Base
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="controls rpg-controls">
          <ul className="rpg-auth-list">
            <li className="rpg-nav-item">
              <a href="/registrer" className="rpg-link rpg-button auth-button">
                REGISTRO
              </a>
            </li>
            <li className="rpg-nav-item">
              <a href="/login" className="rpg-link rpg-button auth-button">
                LOGIN
              </a>
            </li>
          </ul>
          <button
            id="cambio_tema"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="toggle rpg-lever"
          >
            <span className="circle"></span>
            <span className="gold-text">MODO</span>
          </button>
        </div>
      </header>

      {/* --- MAIN --- */}
      {/* 🚀 CORRECCIÓN: Usamos min-h-screen para forzar la altura y centramos verticalmente con items-center */}
      <main className="main rpg-main-content flex justify-center items-center min-h-screen"> 
        <section className="rpg-window rpg-info-scroll" style={{ maxWidth: '450px' }}>
          <h2>🗝️ Recuperar Sello de Acceso</h2>
          <p className="rpg-flavor-text">
            Establece tu nueva Runa Secreta para tu ficha de héroe.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="rpg-form-group">
              <label htmlFor="email" className="rpg-label">
                Correo Arcano (Email)
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="nombre.heroe@gremio.com"
                className="rpg-input"
              />
            </div>

            {/* Nueva Contraseña */}
            <div className="rpg-form-group">
              <label htmlFor="newPassword" className="rpg-label">
                Nueva Runa Secreta
              </label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                required
                placeholder="Mínimo 6 caracteres"
                className="rpg-input"
              />
            </div>

            {/* Confirmar Contraseña */}
            <div className="rpg-form-group">
              <label htmlFor="confirmNewPassword" className="rpg-label">
                Confirmar Runa Secreta
              </label>
              <input
                type="password"
                id="confirmNewPassword"
                name="confirmNewPassword"
                value={formData.confirmNewPassword}
                onChange={handleChange}
                required
                placeholder="Repite la nueva contraseña"
                className="rpg-input"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || response?.redirecting}
              className={`rpg-button form-submit-button ${
                isLoading || response?.redirecting ? 'rpg-button-disabled' : ''
              } flex items-center justify-center`}
            >
              {isLoading ? (
                <>
                  <KeyIcon />
                  <span>Forjando nuevo Sello...</span>
                </>
              ) : response?.redirecting ? (
                <>
                  <span>Sello Aceptado</span> <ArrowRightIcon />
                </>
              ) : (
                'Actualizar Sello de Acceso'
              )}
            </button>

            <p style={{ textAlign: 'center', marginTop: '15px' }}>
              <a href="/login" className="rpg-link-alt">
                Volver a Login
              </a>
            </p>
          </form>

          {/* Mensaje del servidor */}
          {response && (
            <div
              className={`rpg-message-box ${
                response.isError ? 'error-box' : 'success-box'
              }`}
              style={{ marginTop: '1rem', textAlign: 'center' }}
            >
              {response.message}
            </div>
          )}
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="rpg-footer">
        <div className="rpg-message-box">
          <p>
            La forja de nuevas Runas Secretas está supervisada por el Oráculo.
            No compartas tu sello.
          </p>
        </div>
      </footer>
    </div>
  );
}