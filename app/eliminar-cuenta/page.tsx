'use client';

import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import '../../styles/styles.css';

const API_ENDPOINT = '/api/eliminar-cuenta';

interface FormData {
    email: string;
    password: string;
}

export default function EliminarCuentaPage() {
    const router = useRouter();
    const [formData, setFormData] = useState<FormData>({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [isConfirmed, setIsConfirmed] = useState(false); // Flag para el segundo paso de confirmación

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleInitialClick = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.email || !formData.password) {
            setMessage('El Correo Arcano y la Runa Secreta son necesarios para empezar la revocación.');
            return;
        }
        // Pasamos a la confirmación final
        setMessage(''); 
        setIsConfirmed(true);
    };

    const handleConfirmDelete = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            // Envía la petición DELETE al endpoint [cite: 49]
            const response = await axios.delete(API_ENDPOINT, {
                data: {
                    email: formData.email,
                    password_hash: formData.password, // Mapeamos a 'password_hash' que espera el backend
                },
            });

            // Si la operación fue exitosa (status 200)
            const serverMessage = response.data.message || 'Operación de Soft Delete exitosa.';
            setMessage(`⭐ ${serverMessage}`); // Muestra la respuesta en el DOM 
            
            // Redirigir al home después de un Soft Delete exitoso
            setTimeout(() => {
                 router.push('/');
            }, 3000);


        } catch (error) {
            let errorMessage = 'Error crítico: No se pudo contactar al Oráculo del servidor.';
            let status = 500;

            if (axios.isAxiosError(error) && error.response) {
                const data = error.response.data;
                status = error.response.status;
                
                // Muestra la respuesta del servidor en lenguaje que entienda el usuario 
                errorMessage = data.message || `Error ${status}: Fallo en la revocación de estatus.`;
                
                // Mantiene el estado en 'confirmado' para reintentar la eliminación
                setIsConfirmed(true); 
            }

            setMessage(`❌ Revocación Fallida (Cód. ${status}): ${errorMessage}`);

        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="rpg-container rpg-background-delete"> 
            
            {/* HEADER (Manteniendo el estilo del login/recuperar) */}
            <header className="navbar rpg-header compact-header"> 
                <div className="header-group-left"> 
                    <div className="brand">
                        <a href="/"><img className="logo rpg-icon" src="/rpg_icon.png" alt="Logo de Gremio" /></a>
                        <span className="brand-title">Revocación de Ficha</span>
                    </div>
                    <nav className="menu rpg-menu compact-menu"> 
                        <ul className="rpg-nav-list"><li className="rpg-nav-item"><a href="/" className="rpg-link">Punto Base</a></li></ul>
                    </nav>
                </div>
            </header>

            {/* MAIN CONTENT */}
            <main className="main rpg-main-content">
                <section className="rpg-window rpg-info-scroll" style={{ maxWidth: '450px', margin: '80px auto' }}>
                    
                    <h2>💀 Petición de Revocación de Ficha</h2>
                    <p className="rpg-flavor-text">Ingresa tu Correo Arcano y tu Runa Secreta para solicitar la inhabilitación de tu ficha. (Soft Delete)</p>

                    <form onSubmit={isConfirmed ? handleConfirmDelete : handleInitialClick}>
                        
                        {/* Campo Correo Arcano */}
                        <div className="rpg-form-group">
                            <label htmlFor="email" className='rpg-label'>Correo Arcano</label>
                            <input 
                                type="email" 
                                id="email" 
                                name='email' 
                                className='rpg-input' 
                                value={formData.email}
                                onChange={handleChange}
                                required 
                                disabled={loading || isConfirmed} // Deshabilita el email en el paso 2
                            />
                        </div>
                        
                        {/* Campo Runa Secreta (Contraseña) */}
                        <div className="rpg-form-group">
                            <label htmlFor="password" className='rpg-label'>Runa Secreta (Contraseña)</label>
                            <input 
                                type="password" 
                                id="password" 
                                name='password' 
                                className='rpg-input' 
                                value={formData.password}
                                onChange={handleChange}
                                required 
                                disabled={loading}
                            />
                        </div>

                        {/* Botones de Acción */}
                        {!isConfirmed ? (
                            <button type='submit' className="rpg-button form-submit-button" disabled={loading}>
                                {loading ? 'Verificando estatus...' : 'Solicitar Revocación'}
                            </button>
                        ) : (
                            <>
                                <p className="rpg-message-box error-box" style={{ marginBottom: '1rem' }}>
                                    ⚠️ **ADVERTENCIA FINAL:** ¿Estás seguro de que deseas inhabilitar tu ficha? Esta acción requiere la validación de tu Runa Secreta.
                                </p>
                                <button type='submit' className="rpg-button form-submit-button critical-button" disabled={loading}>
                                    {loading ? 'Revocando ficha...' : 'Confirmar Soft Delete (Inhabilitar)'}
                                </button>
                                <button 
                                    type='button' 
                                    onClick={() => { setIsConfirmed(false); setMessage(''); }}
                                    className='rpg-link-alt'
                                    style={{ display: 'block', marginTop: '10px', textAlign: 'center', width: '100%' }}
                                >
                                    Cancelar y Volver
                                </button>
                            </>
                        )}
                    </form>

                    {/* ZONA DE RESPUESTA EN EL DOM */}
                    {message && <p className="rpg-message-box success-box" style={{ marginTop: '1rem', textAlign: 'center' }}>{message}</p>}

                </section>
            </main>

            {/* FOOTER */}
            <footer className="rpg-footer">
                <div className="rpg-message-box">
                    <p>La inhabilitación de fichas está sujeta a la aprobación del Oráculo.</p>
                </div>
            </footer>
        </div>
    );
}