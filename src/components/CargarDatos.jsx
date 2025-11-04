import { useEffect } from "react";
import { db } from '../config/firebase';
import { collection, addDoc, getDocs } from "firebase/firestore";
import jsonData from '../assets/data.json';

let cargar = true;

export default function CargarDatos() {
    useEffect(() => {

        // Función para trabajar con Firestore
        const addData = async (data) => {
            try {
                // Intenta obtener los documentos existentes en la colección
                const querySnapshot = await getDocs(collection(db, "porfolio2025"));

                // Si en el ciclo de vida actual no se cargaron datos y la colección está vacía, agrega los datos
                if(cargar && querySnapshot.empty){
                    cargar = false;
                    const docRef = await addDoc(collection(db, "porfolio2025"), data);
                    console.log("Document written with ID: ", docRef.id);
                }else{
                    console.log("Datos ya cargados previamente.");
                }
            } catch (e) {
                console.error("Error adding document: ", e);
            }
        };
        addData(jsonData);
    }, []);

    return <div>Cargando datos...</div>;
}