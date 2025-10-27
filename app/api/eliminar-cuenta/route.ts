import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

// 🚀 CRÍTICO: Usamos DELETE para la eliminación de cuenta (Soft Delete)
export async function DELETE(req: Request) {
    try {
        const body = await req.json();
        // Recibimos email y password_hash para autenticación antes de eliminar
        const { email, password_hash } = body; 

        // 1. Validación de datos
        if (!email || !password_hash) {
            return NextResponse.json(
                { ok: false, message: "Faltan datos (Correo Arcano y Runa Secreta) para confirmar la eliminación." },
                { status: 400 } // HTTP 400: Bad Request
            );
        }

        // 2. Buscar y verificar la contraseña del usuario (Autenticación)
        const { data: user, error: userError } = await supabase
            .from("accounts")
            .select("password_hash, bit_status") // Solo necesitamos estos campos
            .eq("email", email)
            .single();

        if (userError || !user) {
            return NextResponse.json(
                { ok: false, message: "Usuario no encontrado." },
                { status: 404 } // HTTP 404: Not Found
            );
        }

        // Verificar contraseña (NO SEGURO: en una aplicación real, usarías bcrypt o Supabase Auth)
        if (user.password_hash !== password_hash) {
            return NextResponse.json(
                { ok: false, message: "Runa Secreta incorrecta. La eliminación ha sido denegada." },
                { status: 401 } // HTTP 401: Unauthorized
            );
        }
        
        // Verificar si ya está inactivo (opcional)
        if (user.bit_status === false) {
             return NextResponse.json(
                { ok: false, message: "Esta ficha ya estaba inactiva. No se requiere acción." },
                { status: 409 } // HTTP 409: Conflict
            );
        }

        // 3. 💣 SOFT DELETE: Actualizar el campo bit_status a FALSE 
        const { error: updateError } = await supabase
            .from("accounts")
            .update({ bit_status: false, updated_at: new Date().toISOString() })
            .eq("email", email);

        if (updateError) {
            console.error("Error de Supabase al realizar Soft Delete:", updateError);
            return NextResponse.json(
                { ok: false, message: "Error crítico al revocar el estatus de la ficha." },
                { status: 500 } // HTTP 500: Internal Server Error
            );
        }

        // 4. Respuesta exitosa
        return NextResponse.json(
            { ok: true, message: "✅ Ficha inhabilitada correctamente (Soft Delete). ¡Adiós, Aventurero!" },
            { status: 200 } // HTTP 200: OK (cumple con devolver el código adecuado [cite: 52])
        );

    } catch (err: any) {
        console.error("Error general en el endpoint DELETE /eliminar-cuenta:", err);
        return NextResponse.json(
            { ok: false, message: "Error interno del Oráculo. Intenta de nuevo." },
            { status: 500 }
        );
    }
}