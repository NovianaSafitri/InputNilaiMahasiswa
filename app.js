// app.js
// Logika Aplikasi untuk Input Nilai Mahasiswa

import { db } from './firebase-config.js'; 

import { 
    collection, 
    addDoc, 
    getDocs, 
    doc, 
    updateDoc, 
    deleteDoc 
} from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

const NAMA_KOLEKSI = "nilai_mahasiswa";

const form = document.getElementById('nilaiForm');
const dataList = document.getElementById('dataList');


// ===================================================
// FUNGSI CREATE (Menyimpan Nilai Baru)
// ===================================================

form.addEventListener('submit', function(e) {
    e.preventDefault(); 
    
    const nim = document.getElementById('inputNim').value;
    const mataKuliah = document.getElementById('inputMataKuliah').value; 
    const nilai = document.getElementById('inputNilai').value.toUpperCase(); 
    
    simpanNilai(nim, mataKuliah, nilai);
    form.reset(); 
});


async function simpanNilai(nim, mataKuliah, nilai) {
    try {
        await addDoc(collection(db, NAMA_KOLEKSI), {
            nim: nim,
            mataKuliah: mataKuliah,
            nilai: nilai,
            timestamp: new Date() 
        });
        alert(`Nilai ${nilai} untuk ${mataKuliah} berhasil disimpan!`);
        tampilkanNilai(); 
    } catch (e) {
        console.error("Error saat menambahkan dokumen: ", e);
        alert("Gagal menyimpan data. Pastikan konfigurasi Firebase sudah benar.");
    }
}


// ===================================================
// FUNGSI READ (Mengambil dan Menampilkan Data)
// ===================================================

async function tampilkanNilai() {
    dataList.innerHTML = '<li>Memuat data...</li>';
    const koleksiRef = collection(db, NAMA_KOLEKSI); 
    
    try {
        const snapshot = await getDocs(koleksiRef); 
        dataList.innerHTML = '';
        
        if (snapshot.empty) {
            dataList.innerHTML = '<li>Belum ada data nilai yang tersimpan.</li>';
            return;
        }

        snapshot.forEach((doc) => {
            const data = doc.data();
            const li = document.createElement('li');
            
            // Konten Data
            const dataInfo = document.createElement('span');
            dataInfo.className = 'data-info';
            dataInfo.innerHTML = `NIM: <b>${data.nim}</b> | Mata Kuliah: ${data.mataKuliah} | Nilai: <b>${data.nilai}</b>`;

            // Kontainer Tombol
            const buttonContainer = document.createElement('div');
            buttonContainer.className = 'data-actions';

            // Tombol Edit
            const editButton = document.createElement('button');
            editButton.textContent = 'Edit';
            editButton.className = 'edit-btn';
            editButton.onclick = () => promptUpdate(doc.id, data); 

            // Tombol Hapus
            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Hapus';
            deleteButton.className = 'delete-btn';
            deleteButton.onclick = () => deleteNilai(doc.id); 

            buttonContainer.appendChild(editButton);
            buttonContainer.appendChild(deleteButton);

            li.appendChild(dataInfo);
            li.appendChild(buttonContainer);
            dataList.appendChild(li);
        });
    } catch (error) {
        console.error("Gagal mengambil data: ", error);
        dataList.innerHTML = '<li>Gagal memuat data dari Firestore. Cek Console.</li>';
    }
}


// ===================================================
// FUNGSI UPDATE (Mengubah Nilai)
// ===================================================

function promptUpdate(docId, currentData) {
    const nilaiBaru = prompt(`Ubah nilai untuk MK ${currentData.mataKuliah} (NIM: ${currentData.nim}). Nilai saat ini: ${currentData.nilai}\nMasukkan Nilai Baru (A/B/C/D/E):`);
    
    if (nilaiBaru && nilaiBaru.trim() !== '') {
        // Hanya ambil karakter pertama dan ubah ke huruf kapital
        updateNilai(docId, nilaiBaru.trim().toUpperCase().charAt(0)); 
    }
}

async function updateNilai(docId, nilaiBaru) {
    try {
        const docRef = doc(db, NAMA_KOLEKSI, docId);
        await updateDoc(docRef, {
            nilai: nilaiBaru,
            updatedAt: new Date() 
        });
        alert(`Nilai berhasil diperbarui menjadi ${nilaiBaru}!`);
        tampilkanNilai(); 
    } catch (e) {
        console.error("Error memperbarui dokumen: ", e);
    }
}


// ===================================================
// FUNGSI DELETE (Menghapus Data)
// ===================================================

async function deleteNilai(docId) {
    // Penggunaan window.confirm() sebagai ganti alert() karena ini adalah aplikasi sederhana
    if (confirm("Apakah Anda yakin ingin menghapus data nilai ini secara permanen?")) {
        try {
            const docRef = doc(db, NAMA_KOLEKSI, docId);
            await deleteDoc(docRef);
            alert("Data berhasil dihapus!");
            tampilkanNilai(); 
        } catch (e) {
            console.error("Error menghapus dokumen: ", e);
            alert("Gagal menghapus data.");
        }
    }
}

// Mulai: Panggil fungsi READ saat aplikasi dimuat
tampilkanNilai();
