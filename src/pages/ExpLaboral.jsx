import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function ExpLaboral() {
	const [expLaboral, setExpLaboral] = useState([]);
	const [expNoComprobable, setExpNoComprobable] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const fetchExp = async () => {
			try {
				const querySnapshot = await getDocs(collection(db, "porfolio2025"));
				if (!querySnapshot.empty) {
					const doc = querySnapshot.docs[0];
					const data = doc.data();
					setExpLaboral(Array.isArray(data.experiencia_laboral) ? data.experiencia_laboral : []);
					setExpNoComprobable(Array.isArray(data.experiencia_sin_reconocimiento) ? data.experiencia_sin_reconocimiento : []);
				} else {
					setError("No hay datos en la colección.");
				}
			} catch (e) {
				setError("Error al cargar la experiencia laboral.");
				console.error(e);
			} finally {
				setLoading(false);
			}
		};
		fetchExp();
	}, []);

	if (loading) {
    return <div className="flex justify-center items-center h-64">
        <Loader />
      </div>;
  	}
	if (error) return <div className="p-4 text-red-600">{error}</div>;


	return (
		   <div className="max-w-4xl m-auto p-4">
			   <h1 className="text-3xl font-bold text-center text-[#7EC8E3] mb-8 tracking-wide">Experiencia Laboral</h1>

			   {/* Timeline Comprobable */}
			   <div className="mb-12">
				   <h2 className="text-2xl font-bold text-[#7EC8E3] mb-6">Comprobable</h2>
				   <div className="relative">
					   {/* Línea vertical timeline */}
					   <div className="absolute left-6 top-0 h-full w-1 bg-[#7EC8E3] rounded-full"></div>
					   <div className="flex flex-col gap-8 ml-0 md:ml-8">
						   {expLaboral.map((item, i) => (
							   <div key={item.puesto + i} className="relative flex items-start">
								   {/* Punto timeline */}
								   <div className="w-4 h-4 rounded-full bg-[#FC8F57] border-4 border-white shadow absolute left-0 top-4 md:top-6"></div>
								   <div className="rounded-2xl shadow-lg p-4 flex flex-col justify-between bg-[#18558B] text-white ml-10 w-full hover:scale-[1.03] transition-transform duration-200">
									   <div className="mb-2">
										   <h3 className="text-lg font-semibold mb-1 text-[#FC8F57]">{item.puesto}</h3>
										   <p className="text-sm text-white/80">{item.empresa}</p>
										   <span className="text-xs bg-white/20 px-3 py-1 rounded-full inline-block mt-1 mb-2">{item.fecha}</span>
									   </div>
									   <p className="text-sm text-white/90">{item.descripcion}</p>
								   </div>
							   </div>
						   ))}
					   </div>
				   </div>
			   </div>

			   {/* Timeline No comprobable */}
			   <div>
				   <h2 className="text-2xl font-bold text-[#7EC8E3] mb-6">No comprobable</h2>
				   <div className="relative">
					   {/* Línea vertical timeline */}
					   <div className="absolute left-6 top-0 h-full w-1 bg-[#7EC8E3] rounded-full"></div>
					   <div className="flex flex-col gap-8 ml-0 md:ml-8">
						   {expNoComprobable.map((item, i) => (
							   <div key={item.puesto + i} className="relative flex items-start">
								   {/* Punto timeline */}
								   <div className="w-4 h-4 rounded-full bg-[#FC8F57] border-4 border-white shadow absolute left-0 top-4 md:top-6"></div>
								   <div className="rounded-2xl shadow-lg p-4 flex flex-col justify-between bg-[#18558B] text-white ml-10 w-full hover:scale-[1.03] transition-transform duration-200">
									   <div className="mb-2">
										   <h3 className="text-lg font-semibold mb-1 text-[#FC8F57]">{item.puesto}</h3>
										   <p className="text-sm text-white/80">{item.institucion}</p>
										   <span className="text-xs bg-white/20 px-3 py-1 rounded-full inline-block mt-1 mb-2">{item.fecha}</span>
									   </div>
									   <p className="text-sm text-white/90">{item.descripcion}</p>
								   </div>
							   </div>
						   ))}
					   </div>
				   </div>
			   </div>
		   </div>
	);
}
