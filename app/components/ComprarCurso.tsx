
"use client";

import { useState } from "react";

type ComprarCursoProps = {
  cursoId: string;
  categoria: "academia" | "terapia";
  tienePagoUnico: boolean;
  tienePagoMensual: boolean;
  tienePagoEstandar: boolean;
  tienePagoPremium: boolean;
};

type Modalidad = "unico" | "mensual" | "estandar" | "premium";

export default function ComprarCurso({
  cursoId,
  categoria,
  tienePagoUnico,
  tienePagoMensual,
  tienePagoEstandar,
  tienePagoPremium,
}: ComprarCursoProps) {
  const [comprando, setComprando] = useState<Modalidad | null>(null);
  const [errorCompra, setErrorCompra] = useState("");

  const opciones: {
    modalidad: Modalidad;
    visible: boolean;
    texto: string;
    estilo: string;
  }[] = [
    {
      modalidad: "unico",
      visible: tienePagoUnico,
      texto: "Comprar curso · Pago único",
      estilo: "bg-blue-700 hover:bg-blue-800 text-white",
    },
    {
      modalidad: "mensual",
      visible: tienePagoMensual,
      texto: "Suscribirme mensualmente",
      estilo: "border-2 border-blue-700 text-blue-700 hover:bg-blue-50",
    },
    {
      modalidad: "estandar",
      visible: tienePagoEstandar,
      texto: "Comprar modalidad Estándar",
      estilo: "bg-indigo-600 hover:bg-indigo-700 text-white",
    },
    {
      modalidad: "premium",
      visible: tienePagoPremium,
      texto: "Comprar modalidad Premium ⭐",
      estilo: "bg-amber-500 hover:bg-amber-600 text-white",
    },
  ];

  const opcionesVisibles = opciones.filter((opcion) => opcion.visible);

  async function comprarCurso(modalidad: Modalidad) {
    if (comprando !== null) return;

    try {
      setComprando(modalidad);
      setErrorCompra("");

      const response = await fetch("/api/create-dynamic-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cursoId,
          categoria,
          modalidad,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.error || `Error al iniciar el pago (${response.status}).`
        );
      }

      if (!data?.url || typeof data.url !== "string") {
        throw new Error("Stripe no ha devuelto un enlace de pago válido.");
      }

      window.location.assign(data.url);
    } catch (error) {
      setErrorCompra(
        error instanceof Error
          ? error.message
          : "Error al iniciar el pago."
      );
      setComprando(null);
    }
  }

  return (
    <div className="mt-5 space-y-3">
      {opcionesVisibles.length > 0 ? (
        opcionesVisibles.map((opcion) => (
          <button
            key={opcion.modalidad}
            type="button"
            onClick={() => comprarCurso(opcion.modalidad)}
            disabled={comprando !== null}
            className={`w-full rounded-xl px-6 py-3 font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${opcion.estilo}`}
          >
            {comprando === opcion.modalidad
              ? "Conectando con Stripe..."
              : comprando !== null
                ? "Procesando compra..."
                : opcion.texto}
          </button>
        ))
      ) : (
        <p className="text-sm text-gray-500">
          Próximamente disponible para compra.
        </p>
      )}

      {errorCompra && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600"
        >
          {errorCompra}
        </p>
      )}
    </div>
  );
}
