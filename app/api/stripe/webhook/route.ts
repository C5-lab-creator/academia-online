
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// ==========================================
// CLASSROOM DE LOS CURSOS ANTIGUOS
// ==========================================

const classroomUrls: Record<string, Record<string, string>> = {
  "familias-autismo": {
    estandar: "https://classroom.google.com/c/ODE5OTA2NzI1NDI4?cjc=lmxfrlk3",
    premium: "https://classroom.google.com/c/ODE5OTM4MjQ1OTEw?cjc=xzafkcdw",
  },
  "familias-demencia": {
    estandar: "https://classroom.google.com/c/ODE5OTA2NzczMTc4?cjc=dqlfafnw",
    premium: "https://classroom.google.com/c/ODcyMjU0NDU5NjI5?cjc=rxui6mjj",
  },
  "profesionales-demencia": {
    estandar: "https://classroom.google.com/c/ODcxNjg3NDY3MTY2?cjc=igqu5ih7",
    premium: "https://classroom.google.com/c/ODcyMjYyMzQ0MTAy?cjc=2eujdznj",
  },
  "escuela de espalda": {
    estandar: "https://classroom.google.com/c/ODE5OTA2ODU3MzMw?cjc=ospc6vzr",
    premium: "https://classroom.google.com/c/ODcyMjYyNDMxNzE1?cjc=5php4hgk",
  },
  ergonomia: {
    estandar: "https://classroom.google.com/c/OTAxMzgwMTYwODg0?cjc=jyet2dln",
    premium: "https://classroom.google.com/c/OTAxMzgwNTc3OTI5?cjc=qmffxkch",
  },
  "mayores25-troncales": {
    "": "https://classroom.google.com/c/ODcxNjg3NDU1NzU0?cjc=ylxw56wj",
  },
  "mayores25-especificas": {
    "": "https://classroom.google.com/c/ODcxNjg3MTg4MzA4?cjc=aboudaof",
  },
  "quimica-mayores25": {
    "": "https://classroom.google.com/c/ODcxNjg2NTQ5NTg3?cjc=6qnhi2bi",
  },
  "quimica-selectividad": {
    "": "https://classroom.google.com/c/ODcxNjg2OTI0NDAy?cjc=6aratxf2",
  },
  "matematicas-selectividad": {
    "": "https://classroom.google.com/c/ODcxNjg0NTY0Nzcx?cjc=lcncxz7g",
  },
  "matematicas-bachillerato": {
    "": "https://classroom.google.com/c/ODE5OTA2ODI0MzYw?cjc=yekdiake",
  },
  "quimica-bachillerato": {
    "": "https://classroom.google.com/c/ODE5OTA2Nzc5OTYz?cjc=lrnfm4ho",
  },
  "quimica-uned": {
    "": "https://classroom.google.com/c/ODc2MjAyMDA0NDMz?cjc=iz7dcmso",
  },
  "farmacia-uned": {
    "": "https://classroom.google.com/c/ODc2MjA2MjAyMjAy?cjc=ymzqx5vv",
  },
};

const duracionesCursos: Record<string, number> = {
  "matematicas-selectividad": 30,
  "quimica-selectividad": 30,
};

type Modalidad = "unico" | "mensual" | "estandar" | "premium";
type Categoria = "academia" | "terapia";

// ==========================================
// UTILIDADES
// ==========================================

function stripeId(
  value: string | { id: string } | null | undefined
): string | null {
  if (!value) return null;
  return typeof value === "string" ? value : value.id;
}

function fechaDesdeTimestamp(
  timestamp: number | null | undefined
): string | null {
  return typeof timestamp === "number"
    ? new Date(timestamp * 1000).toISOString()
    : null;
}

function fechaFinSuscripcion(
  subscription: Stripe.Subscription
): string | null {
  const periodos = subscription.items.data
    .map((item) => item.current_period_end)
    .filter((value): value is number => typeof value === "number");

  if (periodos.length > 0) {
    return fechaDesdeTimestamp(Math.max(...periodos));
  }

  const antigua = (
    subscription as Stripe.Subscription & {
      current_period_end?: number;
    }
  ).current_period_end;

  return fechaDesdeTimestamp(antigua);
}

function calcularFechaExpiracion(
  fechaInicio: Date,
  curso: string,
  modalidad: string
): Date | null {
  const duracion = duracionesCursos[curso];

  if (duracion !== undefined) {
    const fecha = new Date(fechaInicio);
    fecha.setDate(fecha.getDate() + duracion);
    return fecha;
  }

  if (modalidad === "premium" || modalidad === "mensual") {
    return null;
  }

  const fecha = new Date(fechaInicio);
  fecha.setMonth(fecha.getMonth() + 6);
  return fecha;
}

function obtenerClassroom(
  curso: string,
  modalidad: string
): string | null {
  return (
    classroomUrls[curso]?.[modalidad] ??
    classroomUrls[curso]?.[""] ??
    null
  );
}

// ==========================================
// BUSCAR CURSO EN SUPABASE
// ==========================================

async function buscarCurso(
  cursoId: string,
  categoria: Categoria
) {
  const { data, error } = await supabaseAdmin
    .from("courses")
    .select(`
      id,
      title,
      slug,
      stripe_course_key,
      classroom_url,
      status,
      category,
      creado_desde_admin
    `)
    .eq("id", cursoId)
    .maybeSingle();

  if (error) {
    throw new Error("Error buscando curso: " + error.message);
  }

  if (!data) {
    throw new Error("No existe el curso con ID: " + cursoId);
  }

  if (data.status !== "published") {
    throw new Error("El curso no está publicado.");
  }

  if (data.category !== categoria) {
    throw new Error("La categoría del curso no coincide.");
  }

  if (!data.creado_desde_admin) {
    throw new Error("El curso no está creado desde administración.");
  }

  return {
    course: data,
    classroomUrl: data.classroom_url,
    courseKey: data.stripe_course_key || data.slug || data.id,
  };
}

// ==========================================
// ASEGURAR QUE EXISTE LA MATRÍCULA
// ==========================================

async function asegurarMatricula(params: {
  userId: string;
  courseId: string;
  purchaseId: string;
  modalidad: string;
  fechaInicio: Date;
  fechaExpiracion: Date | null;
}) {
  const {
    userId,
    courseId,
    purchaseId,
    modalidad,
    fechaInicio,
    fechaExpiracion,
  } = params;

  const { data: existente, error: errorBusqueda } =
    await supabaseAdmin
      .from("enrollments")
      .select("id")
      .eq("purchase_id", purchaseId)
      .maybeSingle();

  if (errorBusqueda) {
    throw new Error(
      "Error comprobando matrícula: " + errorBusqueda.message
    );
  }

  if (existente) {
    console.log("Matrícula ya existente:", existente.id);
    return existente.id;
  }

  const { data: matricula, error } = await supabaseAdmin
    .from("enrollments")
    .insert({
      user_id: userId,
      course_id: courseId,
      purchase_id: purchaseId,
      enrollment_type:
        modalidad === "mensual" ? "subscription" : "purchase",
      status: "active",
      start_date: fechaInicio.toISOString(),
      end_date: fechaExpiracion?.toISOString() ?? null,
    })
    .select("id")
    .single();

  if (error || !matricula) {
    throw new Error(
      "Error creando matrícula: " + error?.message
    );
  }

  return matricula.id;
}

// ==========================================
// REGISTRAR COMPRA
// ==========================================

async function registrarCompra(params: {
  userId: string;
  curso: string;
  modalidad: string;
  classroomUrl: string | null;
  fechaInicio: Date;
  fechaExpiracion: Date | null;
  courseId: string;
  sessionId: string;
  customerId: string | null;
  subscriptionId: string | null;
}) {
  const {
    userId,
    curso,
    modalidad,
    classroomUrl,
    fechaInicio,
    fechaExpiracion,
    courseId,
    sessionId,
    customerId,
    subscriptionId,
  } = params;

  // Buscar compra existente para evitar duplicados.

  const { data: existente, error: errorBusqueda } =
    await supabaseAdmin
      .from("cursos_comprados")
      .select("id")
      .eq("stripe_session_id", sessionId)
      .maybeSingle();

  if (errorBusqueda) {
    throw new Error(errorBusqueda.message);
  }

  let purchaseId: string;

  if (existente) {
    purchaseId = existente.id;

    console.log("Compra ya registrada:", sessionId);
  } else {
    const { data: compra, error: errorCompra } =
      await supabaseAdmin
        .from("cursos_comprados")
        .insert({
          user_id: userId,
          curso,
          modalidad,
          classroom_url: classroomUrl,
          fecha_compra: fechaInicio.toISOString(),
          fecha_inicio: fechaInicio.toISOString(),
          fecha_expiracion: fechaExpiracion?.toISOString() ?? null,
          stripe_session_id: sessionId,
          stripe_checkout_session_id: sessionId,
          stripe_subscription_id: subscriptionId,
          stripe_customer_id: customerId,
          tipo_pago:
            modalidad === "mensual" ? "subscription" : "one_time",
          estado: "active",
        })
        .select("id")
        .single();

    if (errorCompra || !compra) {
      throw new Error(
        "Error creando compra: " + errorCompra?.message
      );
    }

    purchaseId = compra.id;
  }

  // Si falló una matrícula en un intento anterior,
  // se vuelve a intentar sin crear otra compra.

  await asegurarMatricula({
    userId,
    courseId,
    purchaseId,
    modalidad,
    fechaInicio,
    fechaExpiracion,
  });

  return purchaseId;
}

// ==========================================
// BUSCAR COMPRA POR SUSCRIPCIÓN
// ==========================================

async function buscarCompraSuscripcion(subscriptionId: string) {
  const { data, error } = await supabaseAdmin
    .from("cursos_comprados")
    .select("id, user_id, curso, modalidad")
    .eq("stripe_subscription_id", subscriptionId)
    .maybeSingle();

  if (error) {
    throw new Error(
      "Error buscando compra mensual: " + error.message
    );
  }

  return data;
}

// ==========================================
// SINCRONIZAR SUSCRIPCIÓN
// ==========================================

async function sincronizarSuscripcion(
  subscription: Stripe.Subscription
) {
  const compra = await buscarCompraSuscripcion(subscription.id);

  if (!compra) {
    console.warn(
      "No se encontró compra para la suscripción:",
      subscription.id
    );
    return;
  }

  const finPeriodo = fechaFinSuscripcion(subscription);
  const activa =
    subscription.status === "active" ||
    subscription.status === "trialing";

  const { error: errorCompra } = await supabaseAdmin
    .from("cursos_comprados")
    .update({
      fecha_expiracion: finPeriodo,
      estado: activa ? "active" : "cancelled",
      stripe_subscription_id: subscription.id,
      stripe_customer_id: stripeId(subscription.customer),
    })
    .eq("id", compra.id);

  if (errorCompra) {
    throw new Error(
      "Error actualizando compra: " + errorCompra.message
    );
  }

  const { error: errorMatricula } = await supabaseAdmin
    .from("enrollments")
    .update({
      status: activa ? "active" : "cancelled",
      end_date: finPeriodo,
    })
    .eq("purchase_id", compra.id);

  if (errorMatricula) {
    throw new Error(
      "Error actualizando matrícula: " + errorMatricula.message
    );
  }
}

// ==========================================
// OBTENER ID DE SUSCRIPCIÓN DE UNA FACTURA
// ==========================================

function obtenerSubscriptionId(invoice: Stripe.Invoice): string | null {
  const invoiceActual = invoice as Stripe.Invoice & {
    parent?: {
      subscription_details?: {
        subscription?: string | Stripe.Subscription | null;
      } | null;
    } | null;
    subscription?: string | Stripe.Subscription | null;
  };

  return stripeId(
    invoiceActual.parent?.subscription_details?.subscription ??
    invoiceActual.subscription ??
    null
  );
}

// ==========================================
// PROCESAR CHECKOUT
// ==========================================

async function procesarCheckout(
  session: Stripe.Checkout.Session
) {
  if (session.payment_status !== "paid") {
    console.log(
      "Checkout pendiente:",
      session.id,
      session.payment_status
    );
    return;
  }

  const userId = session.metadata?.userId;
  const cursoMetadata = session.metadata?.curso;
  const cursoId = session.metadata?.cursoId;
  const categoria = session.metadata?.categoria;
  const modalidad = session.metadata?.modalidad ?? "";
  const classroomMetadata = session.metadata?.classroomUrl || null;

  if (!userId || !cursoMetadata || !cursoId) {
    throw new Error(
      "Metadata incompleta: falta userId, curso o cursoId."
    );
  }

  if (
    categoria !== "academia" &&
    categoria !== "terapia"
  ) {
    throw new Error("Categoría no válida: " + categoria);
  }

  const modalidadesValidas: Modalidad[] = [
    "unico",
    "mensual",
    "estandar",
    "premium",
  ];

  if (!modalidadesValidas.includes(modalidad as Modalidad)) {
    throw new Error("Modalidad no válida: " + modalidad);
  }

  const {
    course,
    classroomUrl,
    courseKey,
  } = await buscarCurso(cursoId, categoria as Categoria);

  const { data: profile, error: profileError } =
    await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("id", userId)
      .maybeSingle();

  if (profileError || !profile) {
    throw new Error(
      "Perfil del alumno no encontrado: " +
      (profileError?.message || "")
    );
  }

  const classroomFinal =
    classroomUrl ||
    classroomMetadata ||
    obtenerClassroom(cursoMetadata, modalidad);

  const fechaInicio = new Date();

  const subscriptionId = stripeId(session.subscription);
  const customerId = stripeId(session.customer);

  let fechaExpiracion = calcularFechaExpiracion(
    fechaInicio,
    courseKey,
    modalidad
  );

  if (subscriptionId) {
    const subscription =
      await stripe.subscriptions.retrieve(subscriptionId);

    if (
      subscription.status !== "active" &&
      subscription.status !== "trialing"
    ) {
      throw new Error(
        "La suscripción todavía no está activa. Estado: " +
        subscription.status
      );
    }

    const fechaStripe = fechaFinSuscripcion(subscription);

    fechaExpiracion = fechaStripe
      ? new Date(fechaStripe)
      : fechaExpiracion;
  }

  const purchaseId = await registrarCompra({
    userId,
    curso: courseKey,
    modalidad,
    classroomUrl: classroomFinal,
    fechaInicio,
    fechaExpiracion,
    courseId: course.id,
    sessionId: session.id,
    customerId,
    subscriptionId,
  });

  console.log("================================");
  console.log("COMPRA Y MATRÍCULA REGISTRADAS");
  console.log("Alumno:", userId);
  console.log("Curso:", course.title);
  console.log("Categoría:", categoria);
  console.log("Modalidad:", modalidad);
  console.log("Compra:", purchaseId);
  console.log("Sesión:", session.id);
  console.log("Suscripción:", subscriptionId);
  console.log("================================");
}

// ==========================================
// PROCESAR FACTURA PAGADA
// ==========================================

async function procesarFactura(invoice: Stripe.Invoice) {
  const subscriptionId = obtenerSubscriptionId(invoice);

  if (!subscriptionId || invoice.status !== "paid") {
    return;
  }

  const subscription =
    await stripe.subscriptions.retrieve(subscriptionId);

  await sincronizarSuscripcion(subscription);

  console.log(
    "FACTURA PAGADA Y SUSCRIPCIÓN SINCRONIZADA:",
    invoice.id
  );
}

// ==========================================
// FINALIZAR SUSCRIPCIÓN
// ==========================================

async function finalizarSuscripcion(
  subscription: Stripe.Subscription
) {
  const compra = await buscarCompraSuscripcion(subscription.id);

  if (!compra) {
    console.warn(
      "No se encontró compra para la suscripción finalizada:",
      subscription.id
    );
    return;
  }

  const fechaFin =
    fechaDesdeTimestamp(
      (
        subscription as Stripe.Subscription & {
          ended_at?: number | null;
        }
      ).ended_at
    ) ?? new Date().toISOString();

  const { error: errorCompra } = await supabaseAdmin
    .from("cursos_comprados")
    .update({
      estado: "cancelled",
      fecha_expiracion: fechaFin,
    })
    .eq("id", compra.id);

  if (errorCompra) {
    throw new Error(
      "Error finalizando compra: " + errorCompra.message
    );
  }

  const { error: errorMatricula } = await supabaseAdmin
    .from("enrollments")
    .update({
      status: "cancelled",
      end_date: fechaFin,
    })
    .eq("purchase_id", compra.id);

  if (errorMatricula) {
    throw new Error(
      "Error finalizando matrícula: " + errorMatricula.message
    );
  }

  console.log("SUSCRIPCIÓN FINALIZADA:", subscription.id);
}

// ==========================================
// WEBHOOK PRINCIPAL
// ==========================================

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get("stripe-signature");
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!signature || !webhookSecret) {
      return new NextResponse(
        "Configuración webhook incompleta",
        { status: 400 }
      );
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        webhookSecret
      );
    } catch (error) {
      console.error("Firma inválida:", error);

      return new NextResponse("Firma inválida", {
        status: 400,
      });
    }

    console.log("EVENTO STRIPE:", event.type, event.id);

    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        const session =
          event.data.object as Stripe.Checkout.Session;

        await procesarCheckout(session);
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        await procesarFactura(invoice);
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription =
          event.data.object as Stripe.Subscription;

        await sincronizarSuscripcion(subscription);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription =
          event.data.object as Stripe.Subscription;

        await finalizarSuscripcion(subscription);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;

        console.error(
          "PAGO DE SUSCRIPCIÓN FALLIDO:",
          invoice.id
        );

        break;
      }

      default:
        console.log("Evento ignorado:", event.type);
    }

    return NextResponse.json({ received: true });

  } catch (error) {
    console.error("ERROR WEBHOOK:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Error procesando webhook",
      },
      { status: 500 }
    );
  }
}
