'use client';

import axios from 'axios';
import React, { useEffect, useState } from 'react';
import '../../styles/styles.css';

interface FormData {
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  password: string;
  fechaNacimiento: string;
}

type LibrarianState = 'standing' | 'writing' | 'gesturing' | 'celebrating';

export const Page = () => {
  const [formData, setFormData] = useState<FormData>({
    nombres: '', apellidos: '', correo: '', telefono: '', password: '', fechaNacimiento: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [librarianState, setLibrarianState] = useState<LibrarianState>('writing'); 

  useEffect(() => {
    setLibrarianState('writing'); 
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    setLibrarianState('gesturing'); 
    setTimeout(() => setLibrarianState('writing'), 500); 
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setLibrarianState('gesturing');

    // Validación de campos requeridos (basado en el formulario)
    if (!formData.nombres || !formData.apellidos || !formData.correo || 
        !formData.password || !formData.fechaNacimiento) {
      setMessage('Por favor llena todos los campos requeridos.');
      setLoading(false);
      setLibrarianState('standing'); 
      return;
    }

    try {
      // LLAMADA AL ENDPOINT DE REGISTRO USANDO AXIOS
      const apiResponse = await axios.post('/api/register', { 
          // Mapeo de Frontend a las claves que espera el Backend:
          names: formData.nombres,
          last_names: formData.apellidos, // Se mapeará a last_name_f
          email: formData.correo,
          phone: formData.telefono,
          password_hash: formData.password, 
          birth_date: formData.fechaNacimiento,
      });

      const data = apiResponse.data;
      
      // Mostrar respuesta exitosa del servidor en el DOM [cite: 63]
      setMessage(`✅ Registro exitoso. ¡Bienvenido al Gremio! Ficha ID: ${data.client.id || 'N/A'}`);
      setLibrarianState('celebrating'); 
      setTimeout(() => setLibrarianState('writing'), 5000); 
      
      // Limpiar campos, excepto la fecha, para hacer otra prueba rápida
      setFormData(prev => ({
          ...prev,
          nombres: '', apellidos: '', correo: '', password: '', telefono: ''
      }));

    } catch (error) {
      console.error("Error en el registro del frontend:", error);
      let errorMessage = '❌ Error de conexión con el Oráculo del Servidor. Intenta de nuevo.';
      
      // Manejar respuesta de error del servidor [cite: 31]
      if (axios.isAxiosError(error) && error.response) {
          const serverError = error.response.data;
          
          // Validación según el tipo de status/error [cite: 31]
          if (error.response.status === 409) { 
              errorMessage = '❌ Error de Alistamiento: Ya existe un Aventurero con este Correo o Teléfono.';
          } else if (serverError.error) {
              errorMessage = `❌ Error de Alistamiento: ${serverError.error}`;
          } else {
              errorMessage = `❌ Error ${error.response.status}: No se pudo forjar la ficha.`;
          }
      }
      
      // Mostrar respuesta del servidor en el DOM
      setMessage(errorMessage);
      setLibrarianState('standing'); 
    } finally {
      setLoading(false);
    }
  };

  // ... (El resto del return JSX es el mismo y se omite por brevedad)
  return (
    <div className="rpg-container rpg-background-register"> 
      
      {/* HEADER: Barra de Menú al estilo RPG */}
      <header className="navbar rpg-header">
        <div className="brand">
          <a href="/"><img className="logo rpg-icon" src="/rpg_icon.png" alt="Logo de Gremio" /></a>
          <span className="brand-title">Registro del Mestro Bibliotecario</span>
        </div>

        <nav className="menu rpg-menu">
          <ul className="rpg-nav-list"><li className="rpg-nav-item"><a href="/" className="rpg-link">Punto Base</a></li></ul>
        </nav>
        
        <div className="controls rpg-controls">
          <ul className="rpg-auth-list"><li className="rpg-nav-item"><a href="/login" className="rpg-link rpg-button auth-button">LOGIN</a></li></ul>
          <button id="cambio_tema" className="toggle rpg-lever"><span className="circle"></span><span className="gold-text">MODO</span></button>
        </div>
      </header>
      
      <div className={`rpg-npc-librarian ${librarianState}`}></div>
      
      <main className="main rpg-main-content">
        <section className="rpg-window rpg-info-scroll" style={{ maxWidth: '650px', margin: '40px auto' }}>
          
          <h2>📝 Alistamiento de Aventurero (Registro)</h2>
          <p className="rpg-flavor-text">Ingresa tus datos para forjar tu ficha de personaje y unirte al Gremio de Protectores.</p>

          <form onSubmit={handleSubmit}>
            {/* Campos del formulario */}
            <div className="rpg-form-group"><label htmlFor="nombres" className="rpg-label">Nombre de Héroe</label><input type="text" id="nombres" className="rpg-input" name='nombres' value={formData.nombres} onChange={handleChange} required /></div>
            <div className="rpg-form-group"><label htmlFor="apellidos" className="rpg-label">Linaje (Apellidos)</label><input type="text" id="apellidos" className="rpg-input" name='apellidos' value={formData.apellidos} onChange={handleChange} required /></div>
            <div className="rpg-form-group"><label htmlFor="correo" className="rpg-label">Correo Arcano</label><input type="email" id="correo" className="rpg-input" name='correo' value={formData.correo} onChange={handleChange} required /></div>
            <div className="rpg-form-group"><label htmlFor="telefono" className="rpg-label">Teléfono (Llamada de Emergencia)</label><input type="number" id="telefono" className="rpg-input" name='telefono' value={formData.telefono} onChange={handleChange} /></div>
            <div className="rpg-form-group"><label htmlFor="password" className="rpg-label">Runa Secreta (Contraseña)</label><input type="password" id="password" className="rpg-input" name='password' value={formData.password} onChange={handleChange} required /></div>
            <div className="rpg-form-group"><label htmlFor="fechaNacimiento" className="rpg-label">Día del Despertar (Fecha de Nacimiento)</label><input type="date" id="fechaNacimiento" className="rpg-input" name='fechaNacimiento' value={formData.fechaNacimiento} onChange={handleChange} required /></div>

            <button type='submit' className="rpg-button form-submit-button" disabled={loading}>
              {loading ? 'Forjando Ficha...' : 'Forjar Ficha y Enviar'}
            </button>
            
          </form>

          {message && <p className="rpg-message-box" style={{ marginTop: '1rem', textAlign: 'center' }}>{message}</p>}
          <p style={{ textAlign: 'center', marginTop: '20px' }}>
            ¿Ya tienes una ficha? <a href="/login" className="rpg-link-alt">Inicia Sesión</a>
          </p>
          
        </section>
      </main>

      <footer className="rpg-footer">
        <div className="rpg-message-box">
          <p>Asegúrate de que tu runa secreta sea fuerte. ¡Guardando datos!</p>
        </div>
      </footer>
    </div>
  );
};

export default Page;