import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function CvMit() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "porfolio2025"));
        if (!querySnapshot.empty) {
          const doc = querySnapshot.docs[0];
          setData(doc.data());
        } else {
          setError("No hay datos en la colección.");
        }
      } catch (e) {
        console.error(e);
        setError("Error al cargar los datos.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader />
      </div>
    );
  }

  if (error) return <div className="p-4 text-red-600">{error}</div>;

  // helper extractors with fallbacks
  const nombre = data?.nombre || "Martín Varela";
  const puesto = data?.titulo || data?.ocupacion || "Desarrollador Frontend";
  const contacto = {
    email: data?.email || "martin@example.com",
    telefono: data?.telefono || "+34 600 000 000",
    ubicacion: data?.ubicacion || "Madrid, España",
    web: data?.web || data?.portfolio || "portfolio.example.com",
  };

  const resumen = data?.resumen || "";
  const habilidades = Array.isArray(data?.habilidades) ? data.habilidades : [];
  const educacion = Array.isArray(data?.educacion) ? data.educacion : [];
  const expLaboral = Array.isArray(data?.experiencia_laboral) ? data.experiencia_laboral : [];
  const expNoComprobable = Array.isArray(data?.experiencia_sin_reconocimiento) ? data.experiencia_sin_reconocimiento : [];
  const conferencias = Array.isArray(data?.conferencias) ? data.conferencias : [];
  const complementarias = Array.isArray(data?.experiencias_complementarias) ? data.experiencias_complementarias : [];
  const idiomas = Array.isArray(data?.idiomas) ? data.idiomas : data?.languages || [];

  return (
    <div className="p-6">
      <div className="no-print mb-4 flex justify-end">
        <button
          onClick={() => window.print()}
          className="px-3 py-2 rounded bg-blue-600 text-white"
        >
          Imprimir CV
        </button>
      </div>

      <article className="resume mit-layout bg-white text-black p-6 shadow-md">
        <header className="resume-header mb-4">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold">{nombre}</h1>
              <div className="text-sm text-gray-700">{puesto}</div>
            </div>
            <div className="text-sm text-right hidden print:block">
              {/* show compact contact in print header if needed */}
            </div>
          </div>
        </header>

        <div className="mit-body flex flex-col md:flex-row gap-6">
          {/* LEFT: narrow column */}
          <aside className="mit-left md:w-1/3 w-full">
            <section className="mb-4">
              <h3 className="font-semibold mb-2">Contacto</h3>
              <div className="text-sm">
                <div>{contacto.email}</div>
                <div>{contacto.telefono}</div>
                <div>{contacto.ubicacion}</div>
                <div>
                  <a href={`https://${contacto.web}`} className="text-blue-600 break-words">{contacto.web}</a>
                </div>
              </div>
            </section>

            {habilidades.length > 0 && (
              <section className="mb-4">
                <h3 className="font-semibold mb-2">Habilidades</h3>
                <ul className="text-sm list-none">
                  {habilidades.map((h, i) => {
                    const label = typeof h === 'string' ? h : h.skill || h.name || JSON.stringify(h);
                    return (
                      <li key={label + i} className="mb-1">• {label}</li>
                    );
                  })}
                </ul>
              </section>
            )}

            {idiomas.length > 0 && (
              <section className="mb-4">
                <h3 className="font-semibold mb-2">Idiomas</h3>
                <ul className="text-sm list-none">
                  {idiomas.map((l, i) => (
                    <li key={l + i} className="mb-1">• {typeof l === 'string' ? l : l.nombre || l.lang || JSON.stringify(l)}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* educación corta en la columna izquierda (opcional) */}
            {educacion.length > 0 && (
              <section className="mb-4">
                <h3 className="font-semibold mb-2">Educación</h3>
                <ul className="text-sm list-none">
                  {educacion.map((ed, i) => (
                    <li key={(ed.titulo || i) + i} className="mb-1">
                      <strong>{ed.titulo || ed.grado || '—'}</strong>
                      <div className="text-xs text-gray-700">{ed.institucion || ed.escuela} — {ed.fecha || ''}</div>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>

          {/* RIGHT: main column */}
          <main className="mit-right md:w-2/3 w-full">
            {resumen && (
              <section className="mb-4">
                <h3 className="section-title">Perfil profesional</h3>
                <p>{resumen}</p>
              </section>
            )}

            <section className="mb-4">
              <h3 className="section-title">Experiencia profesional</h3>
              {expLaboral.length === 0 && expNoComprobable.length === 0 && (
                <p className="text-sm text-gray-700">Sin experiencia registrada.</p>
              )}

              {expLaboral.map((job, i) => (
                <div key={(job.puesto || i) + i} className="mb-3">
                  <div className="flex justify-between">
                    <div>
                      <h4 className="font-semibold">{job.puesto}</h4>
                      <div className="text-sm text-gray-700">{job.empresa}</div>
                    </div>
                    <div className="text-sm text-gray-700">{job.fecha}</div>
                  </div>
                  {job.descripcion && <p className="text-sm mt-1">{job.descripcion}</p>}
                </div>
              ))}

              {expNoComprobable.length > 0 && (
                <>
                  <h4 className="font-semibold mt-3">Experiencias no comprobables</h4>
                  {expNoComprobable.map((job, i) => (
                    <div key={(job.puesto || i) + i} className="mb-2">
                      <div className="flex justify-between">
                        <div>
                          <strong>{job.puesto}</strong>
                          <div className="text-sm text-gray-700">{job.institucion || job.empresa}</div>
                        </div>
                        <div className="text-sm text-gray-700">{job.fecha}</div>
                      </div>
                      {job.descripcion && <p className="text-sm mt-1">{job.descripcion}</p>}
                    </div>
                  ))}
                </>
              )}
            </section>

            {(conferencias.length > 0 || complementarias.length > 0) && (
              <section className="mb-4">
                <h3 className="section-title">Otras experiencias</h3>
                {conferencias.map((c, i) => (
                  <div key={(c.titulo || i) + i} className="mb-2">
                    <strong>{c.titulo}</strong>
                    <div className="text-sm text-gray-700">{c.institucion} — {c.fecha}</div>
                  </div>
                ))}
                {complementarias.map((c, i) => (
                  <div key={(c.puesto || i) + i} className="mb-2">
                    <strong>{c.puesto || c.titulo}</strong>
                    <div className="text-sm text-gray-700">{c.institucion || ''} — {c.fecha || ''}</div>
                    {c.descripcion && <p className="text-sm">{c.descripcion}</p>}
                  </div>
                ))}
              </section>
            )}

            <section className="mb-4">
              <h3 className="section-title">Proyectos destacados</h3>
              {/* If the dataset contains projects, show them; otherwise keep placeholder */}
              {Array.isArray(data?.proyectos) && data.proyectos.length > 0 ? (
                data.proyectos.map((p, i) => (
                  <div key={(p.titulo || i) + i} className="mb-2">
                    <strong>{p.titulo}</strong>
                    <div className="text-sm text-gray-700">{p.descripcion}</div>
                  </div>
                ))
              ) : (
                <div className="text-sm text-gray-700">Añade tus proyectos a la colección para listarlos aquí.</div>
              )}
            </section>

            <section className="mb-4">
              <h3 className="section-title">Referencias</h3>
              <p>Disponibles a petición.</p>
            </section>
          </main>
        </div>
      </article>
    </div>
  );
}