// firebase-config.js
// Ini adalah file yang berisi kunci unik proyek Anda.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCKdkYIFgbq3AIvU_UPj9DrsqgeLWxhnWE",
  authDomain: "inputdatamahasiswa-8316c.firebaseapp.com",
  projectId: "inputdatamahasiswa-8316c",
  storageBucket: "inputdatamahasiswa-8316c.firebasestorage.app",
  messagingSenderId: "318187229581",
  appId: "1:318187229581:web:6db091c650538d04cd6dc4",
  measurementId: "G-PM7YXZS42C"
};
// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Inisialisasi Firestore dan EKSPOR
export const db = getFirestore(app);
