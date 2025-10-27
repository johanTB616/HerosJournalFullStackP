import { supabase } from "@/lib/supabase"; // Asegúrate que esta instancia tenga permisos de inserción (RLS o Service Role Key)
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      names,
      birth_date,
      email,
      password_hash,
      phone,
      last_names 
    } = body;

    // Validación de campos NOT NULL en tu esquema de DB
    if (!names || !email || !password_hash || !last_names) {
      // Código de estado 400 (Bad Request) 
      return NextResponse.json(
        { ok: false, error: "Faltan datos requeridos (Nombre, Apellido, Correo, Contraseña)." },
        { status: 400 } 
      );
    }
    
    // INSERCIÓN DE DATOS: Mapeo a las columnas de la tabla 'accounts'
    const { data, error } = await supabase
      .from("accounts")
      .insert({
        first_name: names,
        last_name_f: last_names, // Mapea a last_name_f (NOT NULL)
        last_name_m: null,       // Mapea a null (VARCHAR, permite NULL)
        birth_date: birth_date || null, // Permite NULL según tu esquema de DB
        email: email,
        password_hash: password_hash,
        phone: phone || null,   // Permite NULL (UNIQUE, permite NULL)
      })
      .select("id, email") // Respuesta JSON con información pertinente del usuario [cite: 20, 55]
      .single();

    if (error) {
      console.error("Supabase Error al insertar en /register:", error);

      // Manejo de error de duplicidad (UNIQUE constraint violation)
      if (error.code === '23505') { 
         // Código de estado 409 (Conflict)
         return NextResponse.json(
             { ok: false, error: "El correo o el teléfono ya se encuentra registrado." }, 
             { status: 409 }
         );
      }
      
      // Otros errores (RLS, formato de dato, etc.)
      // Código de estado 500 (Internal Server Error)
      return NextResponse.json({ ok: false, error: "Fallo interno al registrar el usuario: " + error.message }, { status: 500 });
    }

    // Respuesta exitosa
    // Código de estado 201 (Created) [cite: 23, 56]
    return NextResponse.json({ ok: true, client: data, message: "Registro exitoso." }, { status: 201 });
    
  } catch (e) {
    console.error("Error general en el endpoint /register:", e);
    // Código de estado 500 (Internal Server Error)
    return NextResponse.json({ ok: false, error: "Error interno del servidor." }, { status: 500 });
  }
}