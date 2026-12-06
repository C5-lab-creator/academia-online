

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
  titulo?: string | null;
  title?: string | null;
  publicado?: boolean;
  status?: string;
  creado_desde_admin?: boolean;
  category?: string | null;
  classroom_url?: string | null;
  lms_course_id?: string | null;
  stripe_price_id_unico?: string | null;
  stripe_price_id_mensual?: string | null;
  stripe_price_id_estandar?: string | null;
  stripe_price_id_premium?: string | null;
};

// Correspondencia de categorías nuevas con las tablas antiguas.
const tablasAntiguas: Record<Categoria, string> = {
  academia: "cursos",
  terapia: "cursosterapia",
};

const columnaPrecio: Record<Modalidad, ColumnaPrecio> = {
  unico: "stripe_price_id_unico",
  mensual: "stripe_price_id_mensual",
  estandar: "stripe_price_id_estandar",
  premium: "stripe_price_id_premium",
};

export async function POST(req: Request) {
  try {
    // ======================================
    // COMPROBAR USUARIO
    // ======================================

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

    // ======================================
    // VALIDAR DATOS
    // ======================================

    const body = await req.json();

    const cursoId = String(body.cursoId || "");
    const categoria = body.categoria as Categoria;
    const modalidad = body.modalidad as Modalidad;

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
      !categoriasPermitidas.includes(categoria) ||
      !modalidadesPermitidas.includes(modalidad)
    ) {
      return NextResponse.json(
        { error: "Los datos de compra son incorrectos." },
        { status: 400 }
      );
    }

    // ======================================
    // BUSCAR CURSO
    // ======================================

    let curso: CursoCompra | null = null;
    let cursoNuevoAdmin = false;

    // Primero buscamos en la tabla nueva de cursos.
    // Solo cursos creados desde el administrador,
    // publicados y de la categoría correspondiente.

    const { data: cursoAdmin, error: errorAdmin } = await db
      .from("courses")
      .select("*")
      .eq("id", cursoId)
      .eq("creado_desde_admin", true)
      .eq("category", categoria)
      .eq("status", "published")
      .maybeSingle();

    if (errorAdmin) {
      throw new Error(
        "Error buscando curso del administrador: " +
          errorAdmin.message
      );
    }

    if (cursoAdmin) {
      curso = cursoAdmin as CursoCompra;
      cursoNuevoAdmin = true;
    }

    // Si no aparece en courses, comprobamos las tablas antiguas.
    // Esto permite mantener compras de cursos anteriores.

    if (!curso) {
      const tabla = tablasAntiguas[categoria];

      const { data: cursoAntiguo, error: errorAntiguo } =
        await db
          .from(tabla)
          .select("*")
          .eq("id", cursoId)
          .eq("publicado", true)
          .maybeSingle();

      if (errorAntiguo) {
        throw new Error(
          "Error buscando curso antiguo: " +
            errorAntiguo.message
        );
      }

      if (cursoAntiguo) {
        curso = cursoAntiguo as CursoCompra;
      }
    }

    if (!curso) {
      return NextResponse.json(
        {
          error:
            "El curso no existe, no está publicado o no pertenece a esta categoría.",
        },
        { status: 404 }
      );
    }

    // ======================================
    // OBTENER PRECIO STRIPE
    // ======================================

    const columna = columnaPrecio[modalidad];
    const precioConfigurado: unknown = curso[columna];

    const priceId =
      typeof precioConfigurado === "string" &&
      precioConfigurado.trim() !== ""
        ? precioConfigurado.trim()
        : null;

    if (!priceId) {
      return NextResponse.json(
        {
          error: `Este curso no tiene configurado el precio ${modalidad} en Stripe.`,
        },
        { status: 400 }
      );
    }

    // ======================================
    // COMPROBAR PRECIO EN STRIPE
    // ======================================

    const price = await stripe.prices.retrieve(priceId);

    if (!price.active) {
      return NextResponse.json(
        {
          error: "Este precio de Stripe ya no está disponible.",
        },
        { status: 400 }
      );
    }

    const mode: Stripe.Checkout.SessionCreateParams.Mode =
      price.recurring ? "subscription" : "payment";

    if (
      (modalidad === "mensual" && !price.recurring) ||
      (modalidad !== "mensual" && price.recurring)
    ) {
      return NextResponse.json(
        {
          error:
            "La modalidad de pago no coincide con el precio configurado en Stripe.",
        },
        { status: 400 }
      );
    }

    // ======================================
    // CONFIGURAR CHECKOUT
    // ======================================

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

    if (!siteUrl) {
      throw new Error(
        "Falta configurar NEXT_PUBLIC_SITE_URL en las variables de entorno."
      );
    }

    const lmsCourseId = curso.lms_course_id || "";

    if (!cursoNuevoAdmin && !lmsCourseId) {
      return NextResponse.json(
        {
          error:
            "Este curso antiguo no tiene configurado el acceso LMS.",
        },
        { status: 400 }
      );
    }

    const metadata = {
      userId: user.id,
      curso: `${
        cursoNuevoAdmin ? "admin" : "antiguo"
      }-${categoria}-${curso.id}`,
      cursoId: String(curso.id),
      lmsCourseId: String(lmsCourseId),
      categoria,
      modalidad,
      classroomUrl: curso.classroom_url || "",
      origen: cursoNuevoAdmin ? "admin" : "antiguo",
    };

    // ======================================
    // CREAR SESIÓN STRIPE
    // ======================================

    const session = await stripe.checkout.sessions.create({
      mode,

      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],

      client_reference_id: user.id,

      metadata,

      ...(mode === "subscription"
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
