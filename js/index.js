  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
  import { getFirestore,collection, addDoc } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
  
  import {datos} from "./elementos.js";


  const firebaseConfig = {
    apiKey: "AIzaSyD4gSVFGzTNXra96cUN0m3JBUBOuMu_Zd0",
    authDomain: "practica-a9eac.firebaseapp.com",
    projectId: "practica-a9eac",
    storageBucket: "practica-a9eac.firebasestorage.app",
    messagingSenderId: "2559575939",
    appId: "1:2559575939:web:f33b3eb2280adcc34e98b6",
    measurementId: "G-5SHZSQ4386"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const db = getFirestore(app);


datos.boton.addEventListener("click",  async function(){
  try {
    const docRef = await addDoc(collection(db, "users"), {
        first: datos.nombre.value,
        last: datos.apellido.value,
        born: Number(datos.fecha.value)
  });
  console.log("Document written with ID: ", docRef.id);
} catch (e) {
  console.error("Error adding document: ", e);
}
})
