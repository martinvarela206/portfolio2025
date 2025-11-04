import foto from "../assets/foto2.png";
import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";
import imagen1 from '../assets/imagen1.png';
import imagen4 from '../assets/imagen4.png';
import imagen5 from '../assets/imagen5.png';

// Mapeo de colores por tecnología
const skillColors = {
  "HTML5": "bg-orange-500",
  "CSS3": "bg-blue-500",
  "JavaScript": "bg-yellow-400 text-black",
  "PHP": "bg-purple-700",
  "Laravel": "bg-red-600",
  "Blade": "bg-red-600",
  "Tailwind": "bg-teal-400",
  "SQL": "bg-green-700",
  "Corel Draw": "bg-green-500",
  "Figma": "bg-violet-500",
  "SVG": "bg-gray-500",
  "Bootstrap": "bg-purple-500",
  "Node.js": "bg-green-600",
  "Express.js": "bg-gray-700",
  "React": "bg-cyan-400 text-black",
  "Java": "bg-red-700",
  "VBA": "bg-green-800",
  "C#": "bg-blue-700",
  "ASP.NET Web Api": "bg-blue-900",
  "ASP.NET Minimal API": "bg-blue-900",
  "ASP.NET MVC": "bg-blue-900",
  "C/C++": "bg-blue-400",
  "Docencia": "bg-indigo-400",
  "Scrum": "bg-yellow-700 text-black",
  "Eloquent ORM": "bg-gray-400",
  "Query Builder": "bg-gray-400",
  "OCI8": "bg-gray-400",
};

export default function Home(){
  const [resumen, setResumen] = useState("");
  const [habilidades, setHabilidades] = useState([]);
  const [expLaboral, setExpLaboral] = useState([]);
  const [educacion, setEducacion] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResumen = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "porfolio2025"));
        if (!querySnapshot.empty) {
          const doc = querySnapshot.docs[0];
          const data = doc.data();
          setResumen(data.resumen || "No hay resumen disponible.");
          setHabilidades(Array.isArray(data.habilidades) ? data.habilidades : []);
          setExpLaboral(Array.isArray(data.experiencia_laboral) ? data.experiencia_laboral.slice(0,2) : []);
          setEducacion(Array.isArray(data.educacion) ? data.educacion.slice(0,2) : []);
        } else {
          setResumen("No hay datos en la colección.");
        }
      } catch (e) {
        setResumen("Error al cargar el resumen.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchResumen();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-64">
        <Loader />
      </div>;
  }

  return (
    <>
      <div className="flex flex-col m-auto max-w-4xl rounded-4xl overflow-hidden">
        <div className="top-card px-4 sm:px-8 pt-8 flex flex-col sm:flex-row items-center justify-center bg-gradient-to-r from-[#18C6DD] via-[#34A5CD] to-[#FC8F57] gap-4 sm:gap-8">
          <h1
            className="font-bold text-3xl sm:text-5xl lg:text-6xl text-center text-amber-50 drop-shadow max-w-full sm:max-w-[420px] mb-4 sm:mb-0"
            style={{ textShadow: "2px 2px 8px #1e3a8a" }}
          >
            Bienvenido a mi Portfolio!
          </h1>
          <img
            src={foto}
            alt="Descripción de la imagen"
            className="rounded-lg w-32 sm:w-[189px] max-w-full h-auto"
          />
        </div>
        <div className="p-2 flex gap-4 bg-white text-black p-8">
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold">Sobre mí</h2>
            <p>{resumen}</p>
          </div>
          <div>
            <img className="rounded-3xl overflow-hidden" src={imagen1} alt="Imagen 1" />
          </div>
        </div>
      </div>

      <div className="max-w-4xl m-auto mt-6 p-6 rounded-3xl bg-[#18558B] shadow-lg">
        <h2 className="text-2xl font-bold text-center text-white mb-4 tracking-wide">Tecnologías que manejo</h2>
        {habilidades.length > 0 && (
          <div className="flex flex-wrap gap-3 justify-center">
            {habilidades.map((h, i) => (
              <span
                key={h.skill + i}
                className={`inline-block px-4 py-2 rounded-full border font-medium text-xs shadow-sm transition-all duration-200 bg-gray-100 text-gray-800 border-gray-300 hover:bg-blue-100 hover:text-blue-900`}
                style={{
                  letterSpacing: '0.5px',
                }}
              >
                {h.skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Card de últimas experiencias laborales - nueva versión */}
  <div className="max-w-4xl m-auto mt-6 p-6 rounded-3xl shadow-lg" style={{ background: '#001638' }}>
        {/* Parte superior */}
        <div className="flex flex-row items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-left text-[#1d609bff] tracking-wide">Últimas Experiencias Laborales</h2>
          <img src={imagen4} alt="Imagen 4" className="rounded-2xl w-32 h-32 object-cover" />
        </div>
        {/* Parte inferior: cards internas */}
        <div className="grid gap-4 md:grid-cols-2">
          {expLaboral.map((item, i) => (
            <div
              key={item.puesto + i}
              className="rounded-2xl p-4 flex flex-col justify-between text-white hover:scale-[1.03] transition-transform duration-200"
              style={{ background: 'transparent', borderRight: '4px solid #1d609bff', borderBottom: '4px solid #1d609bff' }}
            >
              <div className="mb-2">
                <h3 className="text-lg font-semibold mb-1 text-[#1d609bff]">{item.puesto}</h3>
                <p className="text-sm text-white/80">{item.empresa}</p>
                <span className="text-xs bg-white/20 px-3 py-1 rounded-full inline-block mt-1 mb-2">{item.fecha}</span>
              </div>
              <p className="text-sm text-white/90">{item.descripcion}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Card de últimos estudios - nueva versión */}
      <div className="max-w-4xl m-auto mt-6 p-6 rounded-3xl shadow-lg" style={{ background: '#001638' }}>
        {/* Parte superior */}
        <div className="flex flex-row items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-left text-[#1d609bff] tracking-wide">Últimos Estudios</h2>
          <img src={imagen5} alt="Imagen 5" className="rounded-2xl w-32 h-32 object-cover" />
        </div>
        {/* Parte inferior: cards internas */}
        <div className="grid gap-4 md:grid-cols-2">
          {educacion.map((item, i) => (
            <div
              key={item.titulo + i}
              className="rounded-2xl p-4 flex flex-col justify-between text-white hover:scale-[1.03] transition-transform duration-200"
              style={{ background: 'transparent', borderRight: '4px solid #1d609bff', borderBottom: '4px solid #1d609bff' }}
            >
              <div className="mb-2">
                <h3 className="text-lg font-semibold mb-1 text-[#1d609bff]">{item.titulo}</h3>
                <p className="text-sm text-white/80">{item.institucion}</p>
                <span className="text-xs bg-white/20 px-3 py-1 rounded-full inline-block mt-1 mb-2">{item.fecha}</span>
              </div>
              <p className="text-sm text-white/90">{item.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}