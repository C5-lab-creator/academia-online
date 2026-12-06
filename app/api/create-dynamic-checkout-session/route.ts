
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@/lib/server";
import { createClient as createAdmin } from "@supabase/supabase-js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const db = createAdmin(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

type Categoria = "academia" | "terapia";
type Modalidad = "unico" | "mensual" | "estandar" | "premium";

type ColumnaPrecio =
  | "stripe_price_id_unico"
  | "stripe_price_id_mensual"
  | "stripe_price_id_estandar"
  | "stripe_price_id_premium";

type CursoCompra = {
  id: string;
  title?: string | null;
  category?: string | null;
  status?: string | null;
  creado_desde_admin?: boolean;
  classroom_url?: string | null;
  stripe_price_id_unico?: string | null;
  stripe_price_id_mensual?: string | null;
  stripe_price_id_estandar?: string | null;
  stripe_price_id_premium?: string | null;
};

const columnasPrecio: Record<Modalidad, ColumnaPrecio> = {
  unico: "stripe_price_id_unico",
  mensual: "stripe_price_id_mensual",
  estandar: "stripe_price_id_estandar",
  premium: "stripe_price_id_premium",
};

export async function POST(req: Request) {
  try {
    // 1. COMPROBAR USUARIO

    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Debes iniciar sesión para comprar." },
        { status: 401 }
      );
    }

    // 2. VALIDAR DATOS

    const body = await req.json();

    const cursoId = String(body.cursoId || "").trim();
    const categoria = body.categoria;
    const modalidad = body.modalidad;

    const categoriasPermitidas: Categoria[] = [
      "academia",
      "terapia",
    ];

    const modalidadesPermitidas: Modalidad[] = [
      "unico",
      "mensual",
      "estandar",
      "premium",
    ];

    if (
      !cursoId ||
      typeof categoria !== "string" ||
      !categoriasPermitidas.includes(categoria as Categoria) ||
      typeof modalidad !== "string" ||
      !modalidadesPermitidas.includes(modalidad as Modalidad)
    ) {
      return NextResponse.json(
        { error: "Los datos de compra son incorrectos." },
        { status: 400 }
      );
    }

    const categoriaValidada = categoria as Categoria;
    const modalidadValidada = modalidad as Modalidad;

    // 3. BUSCAR CURSO PUBLICADO CREADO DESDE ADMIN

    const { data: cursoAdmin, error: errorAdmin } = await db
      .from("courses")
      .select(`
        id,
        title,
        category,
        status,
        creado_desde_admin,
        classroom_url,
        stripe_price_id_unico,
        stripe_price_id_mensual,
        stripe_price_id_estandar,
        stripe_price_id_premium
      `)
      .eq("id", cursoId)
      .eq("creado_desde_admin", true)
      .eq("category", categoriaValidada)
      .eq("status", "published")
      .maybeSingle();

    if (errorAdmin) {
      console.error("ERROR BUSCANDO CURSO:", errorAdmin);

      throw new Error(
        "Error buscando el curso: " + errorAdmin.message
      );
    }

    if (!cursoAdmin) {
      return NextResponse.json(
        {
          error: "El curso no existe, no está publicado o no pertenece a esta categoría.",
        },
        { status: 404 }
      );
    }

    const curso = cursoAdmin as CursoCompra;

    // 4. OBTENER PRECIO

    const columna = columnasPrecio[modalidadValidada];

    const precioConfigurado = curso[columna];

    const priceId =
      typeof precioConfigurado === "string" &&
      precioConfigurado.trim() !== ""
        ? precioConfigurado.trim()
        : null;

    if (!priceId) {
      return NextResponse.json(
        {
          error: `Este curso no tiene configurado el precio ${modalidadValidada} en Stripe.`,
        },
        { status: 400 }
      );
    }

    // 5. COMPROBAR PRECIO EN STRIPE

    const price = await stripe.prices.retrieve(priceId);

    if (!price.active) {
      return NextResponse.json(
        { error: "Este precio de Stripe ya no está disponible." },
        { status: 400 }
      );
    }

    const esMensual = Boolean(price.recurring);

    if (
      (modalidadValidada === "mensual" && !esMensual) ||
      (modalidadValidada !== "mensual" && esMensual)
    ) {
      return NextResponse.json(
        {
          error: "La modalidad de pago no coincide con el precio configurado en Stripe.",
        },
        { status: 400 }
      );
    }

    // 6. CONFIGURAR CHECKOUT

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

    if (!siteUrl) {
      throw new Error(
        "Falta configurar NEXT_PUBLIC_SITE_URL."
      );
    }

    const metadata = {
      userId: user.id,
      curso: `admin-${categoriaValidada}-${curso.id}`,
      cursoId: String(curso.id),
      categoria: categoriaValidada,
      modalidad: modalidadValidada,
      classroomUrl: curso.classroom_url || "",
      origen: "admin",
    };

    // 7. CREAR SESIÓN STRIPE

    const session = await stripe.checkout.sessions.create({
      mode: esMensual ? "subscription" : "payment",

      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],

      client_reference_id: user.id,
      metadata,

      ...(esMensual
        ? {
            subscription_data: {
              metadata,
            },
          }
        : {}),

      success_url: `${siteUrl}/pago-correcto`,
      cancel_url: `${siteUrl}/pago-cancelado`,
    });

    if (!session.url) {
      throw new Error(
        "Stripe no ha devuelto una dirección de pago."
      );
    }

    return NextResponse.json({
      success: true,
      url: session.url,
    });

  } catch (error) {
    console.error("ERROR CHECKOUT DINÁMICO:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Error al crear el pago.",
      },
      { status: 500 }
    );
  }
}
