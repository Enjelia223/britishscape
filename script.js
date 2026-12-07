/* BritScape — JavaScript (script.js)
   Fungsi: Mengatur interaksi tombol navigasi (Hamburger Menu) pada layar HP/Mobile */

// Menunggu seluruh elemen HTML selesai dimuat sebelum menjalankan JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // 1. Mengambil referensi elemen tombol toggle dan menu navigasi berdasarkan ID atau selector
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    // Memastikan kedua elemen ada di halaman sebelum menambahkan event listener
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            // 2. Toggle kelas 'active' pada navMenu:
            const isOpen = navMenu.classList.toggle('active')});

        // 3. Menutup menu secara otomatis jika pengguna mengklik tautan di dalam menu
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.setAttribute('aria-expanded', 'false');
                    navToggle.innerHTML = '&#9776;';
                }
            });
        });
    }
});

/* BritScape — Formulir Perencanaan Perjalanan (Trip Planner Form)
   Halaman: travel-tips.html
   Fungsi: Memvalidasi input formulir dan menampilkan ringkasan rencana perjalanan
           langsung di halaman yang sama, tanpa mengirim data ke server. */

// Menunggu seluruh elemen HTML selesai dimuat sebelum menjalankan skrip formulir
document.addEventListener('DOMContentLoaded', function () {

    // Ambil referensi elemen formulir berdasarkan ID
    // Jika formulir tidak ada di halaman (misalnya bukan halaman travel-tips), fungsi ini berhenti
    var formulir = document.getElementById('tripPlannerForm');
    if (!formulir) return; // Hentikan skrip jika formulir tidak ditemukan di halaman ini

    // Ambil referensi kotak hasil ringkasan
    var kotakHasil = document.getElementById('tripResult');

    // Ambil referensi setiap elemen span yang akan menampilkan hasil
    var spanDestinasi = document.getElementById('resultDestination');
    var spanDurasi    = document.getElementById('resultDuration');
    var spanMinat     = document.getElementById('resultInterest');
    var spanBulan     = document.getElementById('resultMonth');

    // Tambahkan event listener pada formulir untuk mendengarkan event 'submit'
    formulir.addEventListener('submit', function (event) {

        // Hentikan perilaku default formulir (yaitu reload halaman / kirim ke server)
        event.preventDefault();

        //  LANGKAH 1: Ambil nilai dari setiap field formulir 

        // Ambil nilai pilihan destinasi dari dropdown
        var nilaiDestinasi = document.getElementById('tripDestination').value;

        // Ambil nilai pilihan durasi perjalanan dari dropdown
        var nilaiDurasi = document.getElementById('tripDuration').value;

        // Ambil nilai pilihan minat utama dari dropdown
        var nilaiMinat = document.getElementById('tripInterest').value;

        // Ambil nilai pilihan bulan perjalanan (boleh kosong / opsional)
        var nilaiBulan = document.getElementById('tripMonth').value;

        // LANGKAH 2: Validasi field yang wajib diisi
        // Ketiga field pertama bersifat wajib (required). Jika ada yang kosong, akan menampilkan pesan.

        if (!nilaiDestinasi || !nilaiDurasi || !nilaiMinat) {
            alert('Please fill in all required fields (Destination, Duration, and Main Interest) before submitting.');
            return; // Hentikan eksekusi selanjutnya jika ada field kosong
        }

        // LANGKAH 3: Tampilkan hasil ringkasan di bawah formulir 

        // Isi setiap span dengan nilai yang sudah dipilih pengguna
        spanDestinasi.textContent = nilaiDestinasi;
        spanDurasi.textContent    = nilaiDurasi;
        spanMinat.textContent     = nilaiMinat;

        // Jika bulan tidak dipilih (nilai kosong), tampilkan teks "Not decided yet"
        if (nilaiBulan === '') {
            spanBulan.textContent = 'Not decided yet';
        } else {
            spanBulan.textContent = nilaiBulan;
        }

        // Tampilkan kotak hasil yang sebelumnya disembunyikan dengan display: none
        kotakHasil.style.display = 'block';

        // Gulir halaman secara mulus ke kotak hasil agar pengguna langsung melihatnya
        kotakHasil.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
