import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

// 🚀 CRÍTICO: Usamos el método PUT, que es el que tu frontend está enviando.
export async function PUT(req: Request) { 
  try {
    // 1. Recibimos los datos que tu frontend envía (email y newPassword)
    // Tu frontend envía: { email: string, newPassword: string, confirmNewPassword: string }
    // Solo necesitamos email y newPassword en el backend.
    const { email, newPassword } = await req.json();

    // Validación de campos requeridos
    if (!email || !newPassword) {
      return NextResponse.json(
        { ok: false, message: "Faltan datos requeridos (Correo o Nueva Contraseña)." },
        { status: 400 } // HTTP 400: Bad Request
      );
    }

    // NOTA: Si usas Supabase Auth, necesitarías hashear la newPassword. 
    // Dado que estás actualizando directamente la tabla 'accounts', asumimos 
    // que la newPassword se guarda directamente en password_hash.
    
    // 2. Buscar usuario para confirmar existencia
    const { data: user, error: selectError } = await supabase
      .from('accounts')
      .select('id') // Seleccionamos solo el ID (o cualquier columna) para verificar la existencia
      .eq('email', email)
      .maybeSingle(); 

    if (selectError || !user) {
      return NextResponse.json(
        { ok: false, message: "Usuario no encontrado. Verifica el Correo Arcano." },
        { status: 404 } // HTTP 404: Not Found
      );
    }

    // 3. Actualizar la contraseña
    const { error: updateError } = await supabase
      .from('accounts')
      // Mapeamos el campo newPassword a tu columna password_hash
      .update({ password_hash: newPassword }) 
      .eq('email', email);

    if (updateError) {
        console.error("Error de Supabase al actualizar contraseña:", updateError);
      return NextResponse.json(
        { ok: false, message: "Error del servidor al actualizar el Sello. Intenta de nuevo." }, 
        { status: 500 } // HTTP 500: Internal Server Error
      );
    }

    // 4. Respuesta exitosa
    return NextResponse.json(
      { ok: true, message: "Sello de Acceso actualizado correctamente." },
      { status: 200 } // HTTP 200: OK
    );

  } catch (err: any) {
    console.error("Error general en el endpoint PUT /recuperar-passwords:", err);
    return NextResponse.json(
      { ok: false, message: "Error interno del servidor." },
      { status: 500 } // HTTP 500: Internal Server Error
    );
  }
}