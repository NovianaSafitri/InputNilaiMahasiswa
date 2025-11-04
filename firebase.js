// src/firebase.js

// Import modul yang dibutuhkan
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TEMPELKAN KONFIGURASI UNIK DARI FIREBASE CONSOLE DI SINI
const firebaseConfig = {
  apiKey: "AIzaSy... (PASTIKAN KUNCI ANDA DITEMPEL DI SINI)", 
  authDomain: "inputdatamahasiswa-8316c.firebaseapp.com",
  projectId: "inputdatamahasiswa-8316c",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "...",
};

// 1. Inisialisasi Firebase App
const app = initializeApp(firebaseConfig);

// 2. Inisialisasi Firestore Database
const db = getFirestore(app);

// Ekspor objek db agar bisa digunakan di seluruh proyek
export { db };