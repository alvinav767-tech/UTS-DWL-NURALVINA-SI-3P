/* Bagian 1: Menyimpan Nilai Asli Saat Halaman Dimuat */
const originalNama = document.getElementById('banner-nama').innerHTML;
const originalProfilePicURL = "tes.png"; 
const originalKelasBanner = document.getElementById('banner-kelas').innerHTML; 
const originalKelasHTML = document.querySelector('.div5').innerHTML;

/* PERBAIKAN: Menggunakan nilai default '' untuk background reset yang lebih andal.*/
const defaultBg = ''; 
const originalDiv4Bg = document.querySelector('.div4').style.backgroundColor || defaultBg; 
const originalDiv5Bg = document.querySelector('.div5').style.backgroundColor || defaultBg; 
const originalDiv6Bg = document.querySelector('.div6').style.backgroundColor || defaultBg; 
const originalDiv7Bg = document.querySelector('.div7').style.backgroundColor || defaultBg; 

const originalBodyBg = document.body.style.backgroundColor; 
const originalStatistikHTML = document.querySelector('.div4').innerHTML;
const originalDokumenHTML = document.querySelector('.div7').innerHTML; 


/* Bagian 2: Fungsi untuk Setiap Tombol */

/*1. FUNGSI HOME
 Mengembalikan semua elemen yang berubah ke kondisi semula.*/
function home() {
    console.log("Home diklik: Mengembalikan ke semula");
    
    // Reset Banner (Nama, Foto, Kelas)
    document.getElementById('banner-nama').innerHTML = originalNama;
    document.getElementById('profile-pic').style.backgroundImage = `url('${originalProfilePicURL}')`;
    document.getElementById('banner-kelas').innerHTML = originalKelasBanner; 
    
    // Reset Konten
    document.querySelector('.div5').innerHTML = originalKelasHTML;
    document.querySelector('.div4').innerHTML = originalStatistikHTML;
    document.querySelector('.div7').innerHTML = originalDokumenHTML;
    
    // Reset Warna Latar Belakang (Body, div4, div5, div6, div7)
    document.body.style.backgroundColor = originalBodyBg;
    document.querySelector('.div4').style.backgroundColor = originalDiv4Bg; 
    document.querySelector('.div5').style.backgroundColor = originalDiv5Bg;
    document.querySelector('.div6').style.backgroundColor = originalDiv6Bg;
    document.querySelector('.div7').style.backgroundColor = originalDiv7Bg; 
}

/**
 * 2. FUNGSI MAHASISWA
 * Mengubah nama dan foto profil di banner.
 */
function mahasiswa() {
    console.log("Mahasiswa diklik");
    document.getElementById('banner-nama').innerHTML = "Selamat Datang, NURALVINA"; 
    document.getElementById('profile-pic').style.backgroundImage = "url('gambar.jpg')";
}

/**
 * 3. FUNGSI KELAS
 * Mengganti teks kelas di banner.
 */
function kelas() {
    console.log("Kelas diklik");
    document.getElementById('banner-kelas').innerHTML = "Kelas SI-3P";
    
    // Mereset background div4, div5, div6, div7
    document.querySelector('.div4').style.backgroundColor = originalDiv4Bg;
    document.querySelector('.div5').style.backgroundColor = originalDiv5Bg;
    document.querySelector('.div6').style.backgroundColor = originalDiv6Bg;
    document.querySelector('.div7').style.backgroundColor = originalDiv7Bg;
}

/**
 * 4. FUNGSI AKTIVITAS
 * Mengganti warna background div5 dan div6 (Highlight Merah Muda).
 */
function aktifitas() {
    console.log("Aktivitas diklik: Mengubah background div5 dan div6");
    
    // Highlight background div5 dan div6
    document.querySelector('.div5').style.backgroundColor = "#ff9effff";
    document.querySelector('.div6').style.backgroundColor = "#ff9effff"; 
    
    // Memastikan div4 dan div7 di-reset
    document.querySelector('.div4').style.backgroundColor = originalDiv4Bg;
    document.querySelector('.div7').style.backgroundColor = originalDiv7Bg;
}

/**
 * 5. FUNGSI STATISTIK
 * Hanya mengganti warna background di bagian "Statistik Mahasiswa" (.div4) (Highlight Merah Muda), konten tetap.
 */
function statistik() {
    console.log("Statistik diklik: Mengubah background div4");
    
    // Highlight background div4
    document.querySelector('.div4').style.backgroundColor = "#ff9effff"; 
    
    // Memastikan div5, div6, dan div7 di-reset
    document.querySelector('.div5').style.backgroundColor = originalDiv5Bg;
    document.querySelector('.div6').style.backgroundColor = originalDiv6Bg;
    document.querySelector('.div7').style.backgroundColor = originalDiv7Bg;
}

/**
 * 6. FUNGSI DOKUMEN
 * Hanya mengganti warna background di bagian "Lampiran" (.div7) (Highlight Merah Muda), konten tetap.
 */
function dokumen() {
    console.log("Dokumen diklik: Mengubah background div7");
    
    // HANYA mengubah warna latar belakang div7
    document.querySelector('.div7').style.backgroundColor = "#ff9effff"; 
    
    // Memastikan div4, div5, div6 di-reset
    document.querySelector('.div4').style.backgroundColor = originalDiv4Bg;
    document.querySelector('.div5').style.backgroundColor = originalDiv5Bg;
    document.querySelector('.div6').style.backgroundColor = originalDiv6Bg;
}