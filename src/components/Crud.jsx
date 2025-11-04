import { useState, useEffect } from "react";
import { db } from "../config/firebase";
import { collection, getDocs, updateDoc, doc, arrayUnion, arrayRemove, setDoc } from "firebase/firestore";

const camposPorSeccion = {
  experiencia_laboral: ["puesto", "empresa", "fecha", "descripcion"],
  experiencias_complementarias: ["puesto", "institucion", "fecha", "descripcion"],
  experiencia_sin_reconocimiento: ["puesto", "institucion", "fecha", "descripcion"],
  educacion: ["titulo", "institucion", "fecha", "descripcion"],
  conferencias: ["titulo", "institucion", "fecha"],
};

const opciones = [
  { value: "experiencia_laboral", label: "Experiencia Laboral" },
  { value: "experiencias_complementarias", label: "Experiencias Complementarias" },
  { value: "experiencia_sin_reconocimiento", label: "Experiencia sin Reconocimiento" },
  { value: "educacion", label: "Educación" },
  { value: "conferencias", label: "Conferencias" },
];

export default function Crud() {
  const [seccion, setSeccion] = useState("");
  const [form, setForm] = useState({});
  const [items, setItems] = useState([]);
  const [firebaseId, setFirebaseId] = useState("");
  const [editIdx, setEditIdx] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [mensaje, setMensaje] = useState("");

  // Cargar datos desde Firebase al cambiar la sección
  useEffect(() => {
    const fetchData = async () => {
      if (!seccion) return;
      setMensaje("");
      setItems([]);
      try {
        const querySnapshot = await getDocs(collection(db, "porfolio2025"));
        if (!querySnapshot.empty) {
          const docSnap = querySnapshot.docs[0];
          setFirebaseId(docSnap.id);
          const data = docSnap.data();
          setItems(Array.isArray(data[seccion]) ? data[seccion] : []);
        }
      } catch (e) {
        setMensaje("Error al cargar datos de Firebase");
      }
    };
    fetchData();
  }, [seccion]);

  const handleSeccionChange = (e) => {
    setSeccion(e.target.value);
    setForm({});
    setEditIdx(null);
    setEditForm({});
    setMensaje("");
  };

  // Manejar cambios en los campos del formulario
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Añadir nuevo item a Firebase
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!seccion) return;
    const campos = camposPorSeccion[seccion];
    for (let campo of campos) {
      if (!form[campo] || form[campo].trim() === "") {
        setMensaje("Completa todos los campos.");
        return;
      }
    }
    try {
      const newItems = [...items, form];
      await updateDoc(doc(db, "porfolio2025", firebaseId), {
        [seccion]: newItems
      });
      setItems(newItems);
      setForm({});
      setMensaje("¡Dato añadido correctamente!");
    } catch (e) {
      setMensaje("Error al guardar en Firebase");
    }
  };

  // Eliminar item de Firebase
  const handleDelete = async (idx) => {
    try {
      const newItems = items.filter((_, i) => i !== idx);
      await updateDoc(doc(db, "porfolio2025", firebaseId), {
        [seccion]: newItems
      });
      setItems(newItems);
      setMensaje("Elemento eliminado correctamente");
    } catch (e) {
      setMensaje("Error al eliminar en Firebase");
    }
  };

  // Editar item
  const handleEdit = (idx) => {
    setEditIdx(idx);
    setEditForm({ ...items[idx] });
    setMensaje("");
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleEditSave = async (idx) => {
    const campos = camposPorSeccion[seccion];
    for (let campo of campos) {
      if (!editForm[campo] || editForm[campo].trim() === "") {
        setMensaje("Completa todos los campos para editar.");
        return;
      }
    }
    try {
      const newItems = items.map((item, i) => (i === idx ? editForm : item));
      await updateDoc(doc(db, "porfolio2025", firebaseId), {
        [seccion]: newItems
      });
      setItems(newItems);
      setEditIdx(null);
      setEditForm({});
      setMensaje("Elemento editado correctamente");
    } catch (e) {
      setMensaje("Error al editar en Firebase");
    }
  };

  const handleEditCancel = () => {
    setEditIdx(null);
    setEditForm({});
    setMensaje("");
  };

  return (
    <div className="max-w-4xl m-auto mt-8 p-6 rounded-3xl bg-white shadow-lg border border-gray-200">
      <h2 className="text-3xl font-bold text-center text-[#18558B] mb-6 tracking-wide">CRUD de Portfolio</h2>
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-center">
        <label className="font-semibold text-lg text-[#18558B]">Selecciona sección:</label>
        <select
          className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#18558B]"
          value={seccion}
          onChange={handleSeccionChange}
        >
          <option value="">-- Elige --</option>
          {opciones.map((op) => (
            <option key={op.value} value={op.value}>{op.label}</option>
          ))}
        </select>
      </div>

      {seccion && (
        <form className="mb-8" onSubmit={handleAdd}>
          <div className="grid gap-4 md:grid-cols-2">
            {camposPorSeccion[seccion].map((campo) => (
              <div key={campo} className="flex flex-col">
                <label className="font-medium text-[#18558B] mb-1 capitalize">{campo.replace("_", " ")}</label>
                <input
                  type="text"
                  name={campo}
                  value={form[campo] || ""}
                  onChange={handleChange}
                  className="px-3 py-2 rounded-lg border border-gray-300 bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#18558B]"
                  autoComplete="off"
                />
              </div>
            ))}
          </div>
          <button
            type="submit"
            className="mt-6 px-8 py-2 rounded-full bg-[#18558B] text-white font-bold shadow hover:bg-[#FC8F57] transition-colors"
          >
            Añadir
          </button>
          {mensaje && <div className="mt-4 text-center text-[#FC8F57] font-semibold">{mensaje}</div>}
        </form>
      )}

      {seccion && items.length > 0 && (
        <div className="mt-6">
          <h3 className="text-xl font-bold text-[#18558B] mb-4">Datos en "{opciones.find(o => o.value === seccion)?.label}"</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((item, idx) => (
              <div key={idx} className="rounded-2xl shadow-lg p-4 flex flex-col justify-between bg-[#18558B] text-white">
                {editIdx === idx ? (
                  <>
                    {camposPorSeccion[seccion].map((campo) => (
                      <div key={campo} className="mb-1">
                        <label className="font-semibold text-[#FC8F57]">{campo.replace("_", " ")}: </label>
                        <input
                          type="text"
                          name={campo}
                          value={editForm[campo] || ""}
                          onChange={handleEditChange}
                          className="px-2 py-1 rounded border border-gray-300 text-black bg-white"
                        />
                      </div>
                    ))}
                    <div className="flex gap-2 mt-2">
                      <button
                        className="px-4 py-1 rounded-full bg-[#FC8F57] text-[#18558B] font-bold shadow hover:bg-green-500 hover:text-white transition-colors"
                        onClick={() => handleEditSave(idx)}
                        type="button"
                      >
                        Guardar
                      </button>
                      <button
                        className="px-4 py-1 rounded-full bg-gray-300 text-[#18558B] font-bold shadow hover:bg-gray-500 hover:text-white transition-colors"
                        onClick={handleEditCancel}
                        type="button"
                      >
                        Cancelar
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    {camposPorSeccion[seccion].map((campo) => (
                      <div key={campo} className="mb-1">
                        <span className="font-semibold text-[#FC8F57]">{campo.replace("_", " ")}: </span>
                        <span>{item[campo]}</span>
                      </div>
                    ))}
                    <div className="flex gap-2 mt-2">
                      <button
                        className="px-4 py-1 rounded-full bg-white text-[#18558B] font-bold shadow hover:bg-[#FC8F57] hover:text-white transition-colors"
                        onClick={() => handleEdit(idx)}
                        type="button"
                      >
                        Editar
                      </button>
                      <button
                        className="px-4 py-1 rounded-full bg-[#FC8F57] text-[#18558B] font-bold shadow hover:bg-red-500 hover:text-white transition-colors"
                        onClick={() => handleDelete(idx)}
                        type="button"
                      >
                        Eliminar
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
