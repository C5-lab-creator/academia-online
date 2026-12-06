
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@/lib/server";

type Modalidad = "estandar" | "premium" | "unico" | "mensual";

type PrecioAntiguo = Partial<Record<Modalidad, string>>;

// PRECIOS DE LOS CURSOS ANTIGUOS
const preciosAntiguos: Record<string, PrecioAntiguo> = {

  // AUTISMO
  "familias-autismo": {
    estandar: "price_1U0Ma8GwdiBdCmqJUum7roiD",
    premium: "price_1U0Mb1GwdiBdCmqJlvx2Onic",
  },

  // DEMENCIA FAMILIARES
  "familias-demencia": {
    estandar: "price_1U0MnjGwdiBdCmqJkEX9zDvS",
    premium: "price_1U0MoBGwdiBdCmqJ1g5PUQoh",
  },

  // DEMENCIA PROFESIONALES
  "profesionales-demencia": {
    estandar: "price_1U0MpnGwdiBdCmqJjVVorAMZ",
    premium: "price_1U0MqAGwdiBdCmqJs3SzGvv0",
  },

  // ESCUELA DE ESPALDA
  "escuela de espalda": {
    estandar: "price_1U0MonGwdiBdCmqJ2USEx9rp",
    premium: "price_1U0MpCGwdiBdCmqJYUoMzkGM",
  },

  // ERGONOMÍA
  ergonomia: {
    estandar: "price_1UgU5XGwdiBdCmqJtMOkmbc5",
    premium: "price_1UgU5XGwdiBdCmqJzeBZJED1",
  },

  // CURSOS CON PRECIO ÚNICO O MENSUAL
  "mayores25-troncales": {
    mensual: "price_1U0VP3GwdiBdCmqJt37Yzo75",
  },

  "mayores25-especificas": {
    mensual: "price_1U0ihDGwdiBdCmqJjxeBFbRK",
  },

  "quimica-mayores25": {
    unico: "price_1U0ijKGwdiBdCmqJv9Jyb0F4",
  },

  "quimica-selectividad": {
    unico: "price_1U0VKUGwdiBdCmqJErpbTOwF",
  },

  "matematicas-selectividad": {
    unico: "price_1U0VKyGwdiBdCmqJVfYrCLPe",
  },

  "matematicas-bachillerato": {
    mensual: "price_1U0VLsGwdiBdCmqJQUK7jNF1",
  },

  "quimica-bachillerato": {
    mensual: "price_1U0id0GwdiBdCmqJ4N2kzf9M",
  },

  "farmacia-uned": {
    mensual: "price_1U995GGwdiBdCmqJoyiTy28v",
  },

  "quimica-uned": {
    mensual: "price_1U994rGwdiBdCmqJVorHY8a8",
  },
};


export async function POST(req: Request) {

  try {

    const secretKey = process.env.STRIPE_SECRET_KEY;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

    if (!secretKey) {
      return NextResponse.json(
        { error: "STRIPE_SECRET_KEY no está configurada." },
        { status: 500 }
      );
    }

    if (!siteUrl) {
      return NextResponse.json(
        { error: "NEXT_PUBLIC_SITE_URL no está configurada." },
        { status: 500 }
      );
    }

    const stripe = new Stripe(secretKey);

    // COMPROBAR USUARIO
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

    // DATOS RECIBIDOS
    const body = await req.json();

    const curso = body.curso;
    const modalidadRecibida = body.modalidad;

    if (!curso || typeof curso !== "string") {
      return NextResponse.json(
        { error: "Curso no válido." },
        { status: 400 }
      );
    }

    const modalidadesValidas: Modalidad[] = [
      "estandar",
      "premium",
      "unico",
      "mensual",
    ];

    if (!modalidadesValidas.includes(modalidadRecibida)) {
      return NextResponse.json(
        { error: "Modalidad no válida." },
        { status: 400 }
      );
    }

    const modalidad: Modalidad = modalidadRecibida;

    console.log("========== CREANDO CHECKOUT ==========");
    console.log("Usuario:", user.id);
    console.log("Curso:", curso);
    console.log("Modalidad:", modalidad);

    let priceId: string | null = null;

    let mode: "payment" | "subscription" = "payment";

    let courseId = "";

    // ------------------------------------------------
    // 1. PRIMERO BUSCAMOS LOS CURSOS ANTIGUOS
    // ------------------------------------------------

    const preciosAntiguosCurso = preciosAntiguos[curso];

    if (preciosAntiguosCurso) {

      priceId = preciosAntiguosCurso[modalidad] ?? null;

      if (modalidad === "mensual") {
        mode = "subscription";
      }

      console.log("Curso antiguo encontrado:", curso);
      console.log("Precio:", priceId);

    } else {

      // ----------------------------------------------
      // 2. SI NO ES ANTIGUO, BUSCAMOS EN EL PANEL
      // ----------------------------------------------

      const { data: course, error: courseError } = await supabase
        .from("courses")
        .select(`
          id,
          title,
          slug,
          status,
          stripe_price_id_unico,
          stripe_price_id_mensual,
          stripe_price_id_estandar,
          stripe_price_id_premium
        `)
        .eq("stripe_course_key", curso)
        .maybeSingle();

      if (courseError) {

        console.error(
          "ERROR REAL DE SUPABASE:",
          courseError
        );

        return NextResponse.json(
          {
            error: "Error buscando el curso en Supabase.",
            detalle: courseError.message,
            codigo: courseError.code,
          },
          { status: 500 }
        );
      }

      if (!course) {
        return NextResponse.json(
          { error: "No se encuentra el curso." },
          { status: 404 }
        );
      }

      if (course.status !== "published") {
        return NextResponse.json(
          { error: "Este curso no está publicado." },
          { status: 400 }
        );
      }

      courseId = course.id;

      const precios: Record<Modalidad, string | null> = {
        unico: course.stripe_price_id_unico,
        mensual: course.stripe_price_id_mensual,
        estandar: course.stripe_price_id_estandar,
        premium: course.stripe_price_id_premium,
      };

      priceId = precios[modalidad];

      if (modalidad === "mensual") {
        mode = "subscription";
      }

      console.log("Curso nuevo encontrado:", course.title);
    }

    // ------------------------------------------------
    // 3. COMPROBAR PRECIO
    // ------------------------------------------------

    if (!priceId) {
      return NextResponse.json(
        {
          error: "No existe un precio de Stripe configurado para este curso y modalidad.",
          curso,
          modalidad,
        },
        { status: 400 }
      );
    }

    // ------------------------------------------------
    // 4. VERIFICAR PRECIO EN STRIPE
    // ------------------------------------------------

    const stripePrice = await stripe.prices.retrieve(priceId);

    if (!stripePrice.active) {
      return NextResponse.json(
        { error: "El precio de Stripe está desactivado." },
        { status: 400 }
      );
    }

    if (
      (mode === "subscription" && stripePrice.type !== "recurring") ||
      (mode === "payment" && stripePrice.type !== "one_time")
    ) {
      return NextResponse.json(
        { error: "El tipo de precio no coincide con la modalidad." },
        { status: 400 }
      );
    }

    // ------------------------------------------------
    // 5. METADATA
    // ------------------------------------------------

    const metadata = {
      userId: user.id,
      curso,
      modalidad,
      courseId,
    };

    // ------------------------------------------------
    // 6. CREAR CHECKOUT
    // ------------------------------------------------

    const session = await stripe.checkout.sessions.create({

      mode,

      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],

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

    console.log("Checkout creado:", session.id);

    return NextResponse.json({
      url: session.url,
    });

  } catch (error: unknown) {

    console.error("ERROR STRIPE:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Error creando el pago.",
      },
      { status: 500 }
    );

  }
}
