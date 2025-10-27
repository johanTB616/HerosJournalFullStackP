'use client';

import { useState } from 'react';
import '../../styles/styles.css';

// 1. INTERFACES DE TIPOS PARA MEJORAR LA ROBUSTEZ CON TYPESCRIPT
interface Coords {
    lat: number;
    lon: number;
    name: string;
}

interface ClimaDescripcion {
    icon: string;
    desc: string;
}

// 2. Definición del tipo del objeto COORDENADAS_CIUDADES
// Keyof typeof COORDENADAS_CIUDADES permite usar las claves existentes
// [key: string]: Coords es un índice de tipo string que apunta a un objeto Coords.
const COORDENADAS_CIUDADES: { [key: string]: Coords } = {
    // === MÉXICO / NORTEAMÉRICA ===
    'CDMX': { lat: 19.4326, lon: -99.1332, name: 'Ciudad de México' },
    'MONTERREY': { lat: 25.6866, lon: -100.3175, name: 'Monterrey' },
    'GUADALAJARA': { lat: 20.6597, lon: -103.3496, name: 'Guadalajara' },
    'CANCUN': { lat: 21.1619, lon: -86.8515, name: 'Cancún' },
    'NYC': { lat: 40.7128, lon: -74.0060, name: 'Nueva York' },
    'SF': { lat: 37.7749, lon: -122.4194, name: 'San Francisco' },
    'LA': { lat: 34.0522, lon: -118.2437, name: 'Los Ángeles' },
    'CHICAGO': { lat: 41.8781, lon: -87.6298, name: 'Chicago' },
    'TORONTO': { lat: 43.6532, lon: -79.3832, name: 'Toronto' },
    'VANCOUVER': { lat: 49.2827, lon: -123.1207, name: 'Vancouver' },

    // === AMÉRICA CENTRAL Y SUR ===
    'BOGOTA': { lat: 4.7110, lon: -74.0721, name: 'Bogotá' },
    'SANTIAGO': { lat: -33.4489, lon: -70.6693, name: 'Santiago' },
    'BSAS': { lat: -34.6037, lon: -58.3816, name: 'Buenos Aires' },
    'LIMA': { lat: -12.0464, lon: -77.0428, name: 'Lima' },
    'RIO': { lat: -22.9068, lon: -43.1729, name: 'Río de Janeiro' },
    'SANJUAN': { lat: 18.4655, lon: -66.1057, name: 'San Juan (Puerto Rico)' },
    
    // === EUROPA ===
    'MADRID': { lat: 40.4168, lon: -3.7038, name: 'Madrid' },
    'BARCELONA': { lat: 41.3851, lon: 2.1734, name: 'Barcelona' },
    'LONDRES': { lat: 51.5074, lon: 0.1278, name: 'Londres' },
    'PARIS': { lat: 48.8566, lon: 2.3522, name: 'París' },
    'BERLIN': { lat: 52.5200, lon: 13.4050, name: 'Berlín' },
    'ROMA': { lat: 41.9028, lon: 12.4964, name: 'Roma' },
    'AMSTERDAM': { lat: 52.3676, lon: 4.9041, name: 'Ámsterdam' },
    'MOSCU': { lat: 55.7558, lon: 37.6173, name: 'Moscú' },

    // === ASIA Y ORIENTE MEDIO ===
    'TOKIO': { lat: 35.6895, lon: 139.6917, name: 'Tokio' },
    'SEUL': { lat: 37.5665, lon: 126.9780, name: 'Seúl' },
    'SHANGAI': { lat: 31.2304, lon: 121.4737, name: 'Shanghái' },
    'DUBAI': { lat: 25.2048, lon: 55.2708, name: 'Dubái' },
    'DELHI': { lat: 28.7041, lon: 77.1025, name: 'Nueva Delhi' },

    // === ÁFRICA ===
    'ELCAIRO': { lat: 30.0333, lon: 31.2333, name: 'El Cairo' },
    'CTOWN': { lat: -33.9249, lon: 18.4241, name: 'Ciudad del Cabo' },
    'LAGOS': { lat: 6.5244, lon: 3.3792, name: 'Lagos' },
    
    // === OCEANÍA ===
    'SIDNEY': { lat: -33.8688, lon: 151.2093, name: 'Sídney' },
    'WELLINGTON': { lat: -41.2865, lon: 174.7762, name: 'Wellington' },
};

export default function Clima() {
    // Estado para el input de la ciudad
    const [ciudad, setCiudad] = useState('');
    // Estado para el mensaje de información
    const [climaInfo, setClimaInfo] = useState('Introduce una ciudad y presiona Consultar para saber los augurios.');
    // Estado para el manejo de carga
    const [isLoading, setIsLoading] = useState(false);

    // Función para mapear códigos de clima a descripciones RPG
    // CORRECCIÓN 1: Se tipifica el argumento 'code' como number.
    const getWeatherDescription = (code: number): ClimaDescripcion => {
        // Códigos basados en WMO (usados por Open-Meteo)
        if (code >= 0 && code <= 3) return { icon: '☀️', desc: 'Día Despejado o Nublado Suave' };
        if (code >= 45 && code <= 48) return { icon: '🌫️', desc: 'Niebla Densa: Visibilidad Reducida' };
        if (code >= 51 && code <= 65) return { icon: '🌧️', desc: 'Lluvia Moderada: Peligro de Charcos' };
        if (code >= 71 && code <= 77) return { icon: '❄️', desc: 'Nieve y Hielo: Requiere Equipamiento Invernal' };
        if (code >= 80 && code <= 86) return { icon: '⛈️', desc: 'Tormenta Fuerte: ¡Busca Refugio!' };
        if (code >= 95 && code <= 99) return { icon: '⚡', desc: 'Rayos y Truenos: Clima Severo' };
        return { icon: '❓', desc: 'Condición Arcana Desconocida' };
    };

    // Función principal para buscar el clima
    const handleBuscarClima = async () => {
        const ciudadKey = ciudad.toUpperCase().trim();
        
        // CORRECCIÓN 2: El tipo del objeto COORDENADAS_CIUDADES permite la indexación segura.
        const coords = COORDENADAS_CIUDADES[ciudadKey];

        if (!coords) {
            setClimaInfo(`El Oráculo no conoce las coordenadas de "${ciudad}". Prueba con una abreviatura conocida (CDMX, NYC, SF, etc.).`);
            return;
        }

        const { lat, lon, name } = coords;

        setIsLoading(true);
        setClimaInfo(`Consultando al Oráculo para ${name}...`);

        try {
            // URL de la API de Open-Meteo
            const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
            const response = await fetch(apiUrl);

            if (!response.ok) {
                throw new Error('Error al conectar con el Oráculo (API de Clima).');
            }

            const data = await response.json();
            const current = data.current_weather;

            if (!current) {
                setClimaInfo(`El Oráculo de ${name} está en silencio. Inténtalo más tarde.`);
                return;
            }

            const { icon, desc } = getWeatherDescription(current.weathercode);
            
            // Usar una plantilla JSX para el resultado en lugar de HTML String 
            // es una práctica de React/Next.js más recomendada, pero lo mantendré 
            // como string para respetar tu estructura original con dangerouslySetInnerHTML.
            const resultadoHTML = `
                <h3>${icon} Clima de ${name} ${icon}</h3>
                <p><strong>Temperatura:</strong> ${current.temperature}°C</p>
                <p><strong>Vientos:</strong> ${current.windspeed} km/h (Dirección ${current.winddirection}°)</p>
                <p><strong>Condición:</strong> ${desc}</p>
                <p class="muted-info">Última actualización: ${new Date(current.time).toLocaleTimeString()}</p>
            `;

            setClimaInfo(resultadoHTML);

        } catch (error) {
            // CORRECCIÓN 3: Se comprueba si 'error' es una instancia de Error antes de acceder a 'message'.
            const errorMessage = error instanceof Error ? error.message : "Error desconocido";
            console.error("Error al buscar el clima:", error);
            setClimaInfo(`Error de Conexión. El Oráculo ha sido silenciado: ${errorMessage}`);
        } finally {
            setIsLoading(false);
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
                            {/* Active class aquí */}
                            <li className="rpg-nav-item"><a href="/clima" className="rpg-link active">Oráculo del Clima</a></li>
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

            {/* MAIN CONTENT: Área del Clima */}
            <main className="main rpg-main-content">
                <section className="panel rpg-window rpg-oracle-window">
                    <h2>🌤️ Oráculo del Clima</h2>
                    <div className="form-inline rpg-form-inline">
                        <input 
                            id="ciudadClima" 
                            type="text" 
                            placeholder="Ej: CDMX o Monterrey" 
                            className="rpg-input" 
                            value={ciudad}
                            onChange={(e) => setCiudad(e.target.value)}
                        />
                        <button 
                            id="buscarClima" 
                            className="btn primary rpg-button" 
                            onClick={handleBuscarClima}
                            disabled={isLoading} // Deshabilitar mientras carga
                        >
                            {isLoading ? 'Aguardando...' : 'Consultar'}
                        </button>
                    </div>
                    
                    {/* Renderiza el contenido del estado climaInfo. */}
                    <div 
                        id="climaInfo" 
                        className="clima-info rpg-display-box"
                        // El uso de dangerouslySetInnerHTML es necesario al renderizar HTML como string.
                        dangerouslySetInnerHTML={{ __html: climaInfo }}
                    >
                    </div>

                    <small className="muted rpg-flavor-text">
                        Usa abreviaturas como <code>CDMX</code>, <code>NYC</code>, <code>SF</code>.
                    </small>
                </section>
            </main>

            {/* FOOTER */}
            <footer className="rpg-footer">
                <div className="rpg-gold-display">
                    <span className="rpg-label">Fuente de Datos: </span>
                    <span className="rpg-value">Artefacto API (Open-Meteo)</span>
                </div>
                <div className="rpg-message-box">
                    <p>El Oráculo es claro: ¡Prepárate para el viaje según sus designios!</p>
                </div>
            </footer>
        </div>
    );
}