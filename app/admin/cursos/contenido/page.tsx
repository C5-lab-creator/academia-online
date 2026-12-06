
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Curso = {
  id: string;
  titulo: string;
  publicado: boolean;
};

type Modulo = {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  position: number;
};

type Leccion = {
  id: string;
  module_id: string;
  title: string;
  description: string | null;
  content: string | null;
  video_url: string | null;
  duration_minutes: number;
  position: number;
  is_published: boolean;
};

export default function ContenidoCursos() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [cursoId, setCursoId] = useState("");
  const [modulos, setModulos] = useState<Modulo[]>([]);
  const [lecciones, setLecciones] = useState<Leccion[]>([]);
  const [moduloSeleccionado, setModuloSeleccionado] = useState("");

  const [nuevoModulo, setNuevoModulo] = useState({
    title: "",
    description: "",
  });

  const [nuevaLeccion, setNuevaLeccion] = useState({
    title: "",
    description: "",
    content: "",
    video_url: "",
    duration_minutes: "0",
  });

  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    cargarCursos();
  }, []);

  async function cargarCursos() {
    const { data, error } = await supabase
      .from("cursos")
      .select("id, titulo, publicado")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      return;
    }

    setCursos((data ?? []) as Curso[]);
  }

  async function cargarContenido(id: string) {
    setCargando(true);
    setError("");
    setCursoId(id);
    setModuloSeleccionado("");

    const { data: modulosData, error: modulosError } = await supabase
      .from("course_modules")
      .select("*")
      .eq("course_id", id)
      .order("position", { ascending: true });

    if (modulosError) {
      setError(modulosError.message);
      setCargando(false);
      return;
    }

    const listaModulos = (modulosData ?? []) as Modulo[];
    setModulos(listaModulos);

    if (listaModulos.length > 0) {
      setModuloSeleccionado(listaModulos[0].id);
      await cargarLecciones(listaModulos.map((m) => m.id));
    } else {
      setLecciones([]);
    }

    setCargando(false);
  }

  async function cargarLecciones(moduloIds: string[]) {
    if (moduloIds.length === 0) {
      setLecciones([]);
      return;
    }

    const { data, error } = await supabase
      .from("lessons")
      .select("*")
      .in("module_id", moduloIds)
      .order("position", { ascending: true });

    if (error) {
      setError(error.message);
      return;
    }

    setLecciones((data ?? []) as Leccion[]);
  }

  async function crearModulo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!cursoId || !nuevoModulo.title.trim()) return;

    setError("");

    const { error } = await supabase.from("course_modules").insert({
      course_id: cursoId,
      title: nuevoModulo.title.trim(),
      description: nuevoModulo.description || null,
      position: modulos.length,
    });

    if (error) {
      setError(error.message);
      return;
    }

    setNuevoModulo({ title: "", description: "" });
    await cargarContenido(cursoId);
  }

  async function crearLeccion(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!moduloSeleccionado || !nuevaLeccion.title.trim()) return;

    setError("");

    const posicion = lecciones.filter(
      (l) => l.module_id === moduloSeleccionado
    ).length;

    const { error } = await supabase.from("lessons").insert({
      module_id: moduloSeleccionado,
      title: nuevaLeccion.title.trim(),
      description: nuevaLeccion.description || null,
      content: nuevaLeccion.content || null,
      video_url: nuevaLeccion.video_url || null,
      duration_minutes: Number(nuevaLeccion.duration_minutes) || 0,
      position: posicion,
      is_published: false,
    });

    if (error) {
      setError(error.message);
      return;
    }

    setNuevaLeccion({
      title: "",
      description: "",
      content: "",
      video_url: "",
      duration_minutes: "0",
    });

    await cargarLecciones(modulos.map((m) => m.id));
  }

  async function eliminarModulo(id: string) {
    if (!window.confirm("¿Eliminar este módulo y sus lecciones?")) return;

    const { error } = await supabase
      .from("course_modules")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    await cargarContenido(cursoId);
  }

  async function eliminarLeccion(id: string) {
    if (!window.confirm("¿Eliminar esta lección?")) return;

    const { error } = await supabase
      .from("lessons")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    await cargarLecciones(modulos.map((m) => m.id));
  }

  async function publicarLeccion(leccion: Leccion) {
    const { error } = await supabase
      .from("lessons")
      .update({ is_published: !leccion.is_published })
      .eq("id", leccion.id);

    if (error) {
      setError(error.message);
      return;
    }

    await cargarLecciones(modulos.map((m) => m.id));
  }

  async function moverModulo(indice: number, direccion: number) {
    const destino = indice + direccion;
    if (destino < 0 || destino >= modulos.length) return;

    const actual = modulos[indice];
    const otro = modulos[destino];

    const primero = await supabase
      .from("course_modules")
      .update({ position: otro.position })
      .eq("id", actual.id);

    if (primero.error) {
      setError(primero.error.message);
      return;
    }

    const segundo = await supabase
      .from("course_modules")
      .update({ position: actual.position })
      .eq("id", otro.id);

    if (segundo.error) {
      setError(segundo.error.message);
      return;
    }

    await cargarContenido(cursoId);
  }

  async function moverLeccion(leccion: Leccion, direccion: number) {
    const lista = lecciones
      .filter((l) => l.module_id === leccion.module_id)
      .sort((a, b) => a.position - b.position);

    const indice = lista.findIndex((l) => l.id === leccion.id);
    const destino = indice + direccion;

    if (destino < 0 || destino >= lista.length) return;

    const otra = lista[destino];

    const primero = await supabase
      .from("lessons")
      .update({ position: otra.position })
      .eq("id", leccion.id);

    if (primero.error) {
      setError(primero.error.message);
      return;
    }

    const segundo = await supabase
      .from("lessons")
      .update({ position: leccion.position })
      .eq("id", otra.id);

    if (segundo.error) {
      setError(segundo.error.message);
      return;
    }

    await cargarLecciones(modulos.map((m) => m.id));
  }

  const leccionesDelModulo = lecciones
    .filter((l) => l.module_id === moduloSeleccionado)
    .sort((a, b) => a.position - b.position);

  return (
    <main className="contenido">
      <h1>Contenido de cursos</h1>

      {error && <p className="error">{error}</p>}

      <section className="panel">
        <label>
          Selecciona un curso
          <select
            value={cursoId}
            onChange={(e) => cargarContenido(e.target.value)}
          >
            <option value="">-- Seleccionar curso --</option>
            {cursos.map((curso) => (
              <option value={curso.id} key={curso.id}>
                {curso.titulo}
              </option>
            ))}
          </select>
        </label>
      </section>

      {cursoId && (
        <>
          <section className="panel">
            <h2>Crear módulo</h2>

            <form onSubmit={crearModulo}>
              <input
                required
                placeholder="Nombre del módulo"
                value={nuevoModulo.title}
                onChange={(e) =>
                  setNuevoModulo({
                    ...nuevoModulo,
                    title: e.target.value,
                  })
                }
              />

              <textarea
                placeholder="Descripción"
                value={nuevoModulo.description}
                onChange={(e) =>
                  setNuevoModulo({
                    ...nuevoModulo,
                    description: e.target.value,
                  })
                }
              />

              <button type="submit">Añadir módulo</button>
            </form>
          </section>

          <section className="panel">
            <h2>Módulos</h2>

            {cargando ? (
              <p>Cargando contenido...</p>
            ) : modulos.length === 0 ? (
              <p>Este curso todavía no tiene módulos.</p>
            ) : (
              modulos.map((modulo, indice) => (
                <article className="modulo" key={modulo.id}>
                  <button
                    className="seleccionar"
                    onClick={() => setModuloSeleccionado(modulo.id)}
                  >
                    {modulo.title}
                  </button>

                  <div className="acciones">
                    <button
                      onClick={() => moverModulo(indice, -1)}
                      disabled={indice === 0}
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => moverModulo(indice, 1)}
                      disabled={indice === modulos.length - 1}
                    >
                      ↓
                    </button>
                    <button
                      className="eliminar"
                      onClick={() => eliminarModulo(modulo.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))
            )}
          </section>

          {moduloSeleccionado && (
            <section className="panel">
              <h2>Lecciones del módulo</h2>

              <form onSubmit={crearLeccion}>
                <input
                  required
                  placeholder="Título de la lección"
                  value={nuevaLeccion.title}
                  onChange={(e) =>
                    setNuevaLeccion({
                      ...nuevaLeccion,
                      title: e.target.value,
                    })
                  }
                />

                <input
                  placeholder="Descripción"
                  value={nuevaLeccion.description}
                  onChange={(e) =>
                    setNuevaLeccion({
                      ...nuevaLeccion,
                      description: e.target.value,
                    })
                  }
                />

                <textarea
                  placeholder="Contenido de la lección"
                  value={nuevaLeccion.content}
                  onChange={(e) =>
                    setNuevaLeccion({
                      ...nuevaLeccion,
                      content: e.target.value,
                    })
                  }
                />

                <input
                  placeholder="URL del vídeo"
                  value={nuevaLeccion.video_url}
                  onChange={(e) =>
                    setNuevaLeccion({
                      ...nuevaLeccion,
                      video_url: e.target.value,
                    })
                  }
                />

                <input
                  type="number"
                  min="0"
                  placeholder="Duración en minutos"
                  value={nuevaLeccion.duration_minutes}
                  onChange={(e) =>
                    setNuevaLeccion({
                      ...nuevaLeccion,
                      duration_minutes: e.target.value,
                    })
                  }
                />

                <button type="submit">Añadir lección</button>
              </form>

              <div className="lista-lecciones">
                {leccionesDelModulo.map((leccion, indice) => (
                  <article className="leccion" key={leccion.id}>
                    <div>
                      <strong>{leccion.title}</strong>
                      <p>
                        {leccion.duration_minutes} minutos ·{" "}
                        {leccion.is_published ? "Publicada" : "Borrador"}
                      </p>
                    </div>

                    <div className="acciones">
                      <button
                        onClick={() => moverLeccion(leccion, -1)}
                        disabled={indice === 0}
                      >
                        ↑
                      </button>
                      <button
                        onClick={() => moverLeccion(leccion, 1)}
                        disabled={indice === leccionesDelModulo.length - 1}
                      >
                        ↓
                      </button>
                      <button onClick={() => publicarLeccion(leccion)}>
                        {leccion.is_published ? "Ocultar" : "Publicar"}
                      </button>
                      <button
                        className="eliminar"
                        onClick={() => eliminarLeccion(leccion.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </article>
                ))}

                {leccionesDelModulo.length === 0 && (
                  <p>Este módulo todavía no tiene lecciones.</p>
                )}
              </div>
            </section>
          )}
        </>
      )}

      <style jsx>{`
        .contenido {
          max-width: 1100px;
          margin: auto;
          padding: 24px;
          color: #202638;
        }
        .panel {
          padding: 20px;
          margin: 18px 0;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          background: white;
        }
        form { display: grid; gap: 12px; }
        input, textarea, select {
          width: 100%;
          box-sizing: border-box;
          padding: 11px;
          border: 1px solid #ccd2dc;
          border-radius: 8px;
          font: inherit;
        }
        textarea { min-height: 80px; }
        button {
          padding: 9px 13px;
          border: 0;
          border-radius: 8px;
          background: #243b70;
          color: white;
          cursor: pointer;
        }
        button:disabled { opacity: .4; cursor: not-allowed; }
        .modulo, .leccion {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 13px 0;
          border-bottom: 1px solid #e5e7eb;
        }
        .seleccionar { text-align: left; }
        .acciones { display: flex; flex-wrap: wrap; gap: 6px; }
        .eliminar { background: #b42318; }
        .error { color: #b42318; }
        .lista-lecciones { margin-top: 20px; }
        .leccion p { margin: 5px 0; color: #687386; }
        @media (max-width: 650px) {
          .modulo, .leccion {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>
    </main>
  );
}
