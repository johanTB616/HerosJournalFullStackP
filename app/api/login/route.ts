import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

/**
 * Maneja las peticiones GET a /api/auth/login para buscar un usuario por email.
 */
export async function GET(request: Request) {
    
    // --- Bloque de inicialización de Supabase ---
    // Busca las variables con el prefijo NEXT_PUBLIC_ (según la configuración de tu .env)
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL; 
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY; 

    if (!supabaseUrl || !supabaseKey) {
        console.error("ERROR CRÍTICO: Claves de Supabase faltantes. Revisar el archivo .env.");
        return NextResponse.json({ 
            error: 'Error de configuración del Oráculo (500). Claves de servidor faltantes.' 
        }, { status: 500 });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);
    // ---------------------------------------------

    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
        return NextResponse.json({ error: 'Falta el Correo Arcano (email).' }, { status: 400 });
    }

    // ✅ Nombre de la tabla verificado: 'accounts'
    const TABLE_NAME = 'accounts'; 
    
    try {
        // 2. Consulta a la tabla 'accounts'
        const { data, error } = await supabase
            .from(TABLE_NAME) 
            // Selecciona las columnas necesarias para el login (email, id, hash de contraseña)
            .select('id, email, password_hash') 
            .eq('email', email) // Usa la columna 'email' como se ve en tu base de datos
            .single();

        if (error && error.code !== 'PGRST116') { // PGRST116 = No Rows Found
            console.error('Supabase Error:', error);
            // Error de la base de datos (Ej. fallo de conexión/consulta)
            return NextResponse.json({ error: 'Error interno del Oráculo: No se pudo completar la consulta.' }, { status: 500 });
        }

        if (!data) {
            // Usuario no existe (HTTP 404 Not Found)
            return NextResponse.json({ error: 'Credenciales Arcanas no reconocidas en el Gremio.' }, { status: 404 });
        }

        // 3. Éxito: Usuario encontrado (HTTP 200 OK). Retorna los datos.
        return NextResponse.json(data, { status: 200 });

    } catch (err) {
        console.error('General Error:', err);
        return NextResponse.json({ error: 'Error de red o servidor al intentar contactar la base de datos.' }, { status: 500 });
    }
}

// Opcional: Bloquear otros métodos (POST, PUT, DELETE) para esta ruta.
export async function POST() {
    return NextResponse.json({ message: 'Método no permitido para esta consulta.' }, { status: 405 });
}