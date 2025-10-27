'use client';

import { useRouter } from 'next/navigation'; // Importamos useRouter
import React, { useState } from 'react';
import '../../styles/styles.css';

const API_ENDPOINT = '/api/login';

// SIMULACIÓN DE DATOS DE USUARIO PARA TIPADO
interface UserInfo {
    id: string; // Agregado ya que tu API lo devuelve
    email: string;
    password_hash: string; // Agregado ya que tu API lo devuelve
    nombres?: string; // Asumo que este campo existe en tu DB para el nombre de héroe
}

export const Page = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [userData, setUserData] = useState<UserInfo | null>(null);
    const router = useRouter(); // Inicializamos useRouter

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setUserData(null);

        if (!email) {
            setMessage('El Correo Arcano es requerido para la consulta.');
            setLoading(false);
            return;
        }

        // Declaramos 'status' fuera de 'try'
        let status = 0; 
        let success = false; // Flag para controlar si hubo éxito

        try {
            const response = await fetch(`${API_ENDPOINT}?email=${encodeURIComponent(email)}`, { 
                method: 'GET' 
            });
            
            const data = await response.json();
            status = response.status; // Asignamos el valor aquí

            if (status === 200) {
                // Éxito: Usuario encontrado y autenticado
                const user: UserInfo = data;
                
                // 1. Determinar el nombre a usar
                const heroName = user.nombres || user.email.split('@')[0];

                // 2. GUARDAR DATOS CLAVE EN LOCALSTORAGE
                localStorage.setItem('userHeroName', heroName);
                localStorage.setItem('userEmail', user.email);

                setUserData(user);
                setMessage(`✅ Autorización concedida. Ficha de ${heroName} cargada. Redirigiendo...`);
                success = true; // Establecemos el flag de éxito
                
                // 3. REDIRECCIÓN AL DASHBOARD usando next/navigation
                setTimeout(() => {
                    router.push('/dashboard'); 
                }, 500); 
                
                // Salimos de la función inmediatamente para que el 'finally' no reinicie el 'loading'
                return; 

            } else if (status === 404) {
                setMessage(`⚠️ Alerta: ${data.error || 'Usuario no encontrado.'}`);
            } else {
                setMessage(`❌ Error del Oráculo (Cód. ${status}): ${data.error || 'Fallo inesperado al conectar.'}`);
            }

        } catch (error) {
            console.error(error);
            setMessage('❌ Fallo de red: La conexión con el Oráculo ha sido interrumpida.');
        } finally {
            // Solo desactivamos el loading si NO fue exitoso (es decir, si no hubo redirección)
            if (!success) {
                 setLoading(false);
            }
        }
    };
    
    // Nueva función para manejar el clic del botón de recuperación
    const handleRecoverClick = () => {
        router.push('/recuperar-password');
    };


    return (
        <div className="rpg-container rpg-background-login"> 
            
            {/* HEADER */}
            <header className="navbar rpg-header compact-header"> 
                <div className="header-group-left"> 
                    <div className="brand">
                        <a href="/"><img className="logo rpg-icon" src="/rpg_icon.png" alt="Logo de Gremio" /></a>
                        <span className="brand-title">Diario de Aventuras</span>
                    </div>
                    <nav className="menu rpg-menu compact-menu"> 
                        <ul className="rpg-nav-list"><li className="rpg-nav-item"><a href="/" className="rpg-link">Punto Base</a></li></ul>
                    </nav>
                </div>
                <div className="controls rpg-controls">
                    <ul className="rpg-auth-list"><li className="rpg-nav-item"><a href="/registrer" className="rpg-link rpg-button auth-button">REGISTRO</a></li></ul>
                    <button id="cambio_tema" className="toggle rpg-lever"><span className="circle"></span><span className="gold-text">MODO</span></button>
                </div>
            </header>

            {/* MAIN CONTENT */}
            <main className="main rpg-main-content">
                <section className="rpg-window rpg-info-scroll" style={{ maxWidth: '450px', margin: '80px auto' }}>
                    
                    <h2>🚪 Consulta de Ficha (Login)</h2>
                    <p className="rpg-flavor-text">Ingresa tu Correo Arcano para verificar la existencia de tu ficha de personaje.</p>

                    <form onSubmit={handleSubmit}>
                        {/* Campo Usuario (Correo Arcano) */}
                        <div className="rpg-form-group">
                            <label htmlFor="user" className='rpg-label'>Usuario (Correo Arcano)</label>
                            <input 
                              type="email" 
                              id="user" 
                              name='user' 
                              className='rpg-input' 
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required 
                              disabled={loading}
                            />
                        </div>
                        
                        {/* ⚠️ Campo Contraseña ELIMINADO para cumplir el requisito de solo email en GET */}
                        
                        <button type='submit' className="rpg-button form-submit-button" disabled={loading}>
                            {loading ? 'Consultando Oráculo...' : 'Consultar Ficha'}
                        </button>
                    </form>

                    {/* ZONA DE RESPUESTA EN EL DOM */}
                    {message && <p className="rpg-message-box" style={{ marginTop: '1rem', textAlign: 'center' }}>{message}</p>}

                    {userData && (
                        <div className="rpg-status-window" style={{ marginTop: '1.5rem', border: '2px solid #4CAF50' }}>
                            <h3>Ficha Encontrada</h3>
                            <p>Email: <strong style={{ color: '#ffd700' }}>{userData.email}</strong></p>
                            <p>ID de Ficha: <strong style={{ color: '#90ee90' }}>{userData.id}</strong></p>
                            <p className="rpg-flavor-text">¡Bienvenido de vuelta, Aventurero!</p>
                        </div>
                    )}
                    
                    {/* BOTÓN DE RECUPERACIÓN MODIFICADO */}
                    <button 
                        onClick={handleRecoverClick} 
                        className='rpg-button rpg-link-alt' 
                        style={{ marginTop: '20px' }}
                        disabled={loading} // Deshabilitar si está cargando la consulta principal
                    >
                        Recuperar Sello de Acceso
                    </button>
                    
                    <p style={{ textAlign: 'center', marginTop: '20px' }}>
                        ¿No tienes una ficha? <a href="/registrer" className="rpg-link-alt">Alistamiento Rápido</a>
                    </p>

                </section>
            </main>

            {/* FOOTER */}
            <footer className="rpg-footer">
                <div className="rpg-message-box">
                    <p>Acceso restringido. Solo miembros del gremio autorizados.</p>
                </div>
            </footer>
        </div>
    );
};

export default Page;