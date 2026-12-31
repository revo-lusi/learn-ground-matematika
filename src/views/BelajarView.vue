<template>
  <section
    class="flex flex-col items-center justify-center gap-6 min-h-screen px-4 py-12"
    id="belajar"
  >
    <div class="max-w-2xl text-center">
      <span
        class="inline-block bg-yellow-100 border border-black rounded-sm px-3 py-1 text-xs font-bold uppercase tracking-wide mb-3"
      >
        Segera Hadir
      </span>
      <h1 class="text-4xl md:text-5xl font-bold text-black">Jalur Belajar Matematika</h1>
      <p class="italic text-black mt-3 text-base md:text-lg">
        Modul ringkas, peta konsep, dan pembahasan bertahap untuk membangun pemahaman matematika
        dari dasar.
      </p>
    </div>

    <!-- Kotak Pratinjau Modul Belajar -->
    <div class="bg-white border border-black rounded-sm p-6 max-w-2xl w-full text-left">
      <h2 class="font-bold text-lg border-b border-black pb-2 mb-3">Modul yang Sedang Disusun:</h2>
      <ul class="space-y-2.5 text-sm text-black">
        <li class="flex items-start gap-2">
          <span class="font-bold">•</span>
          <div>
            <strong>Aritmatika & Pola Bilangan:</strong> Konsep dasar operasi hitung, kelipatan, dan
            tabel hubungan angka.
          </div>
        </li>
        <li class="flex items-start gap-2">
          <span class="font-bold">•</span>
          <div>
            <strong>Aljabar Dasar:</strong> Memahami variabel, penyederhanaan bentuk, dan
            penyelesaian persamaan linear.
          </div>
        </li>
        <li class="flex items-start gap-2">
          <span class="font-bold">•</span>
          <div>
            <strong>Statistika & Pengolahan Data:</strong> Membaca sebaran data serta menghitung
            ukuran pemusatan (Mean, Median, Modus).
          </div>
        </li>
        <li class="flex items-start gap-2">
          <span class="font-bold">•</span>
          <div>
            <strong>Geometri Analitik Datar:</strong> Sistem koordinat, vektor bidang, dan hubungan
            garis.
          </div>
        </li>
      </ul>
    </div>

    <!-- Tombol Arahkan ke Fitur yang Sudah Aktif -->
    <div class="flex flex-wrap justify-center gap-3">
      <router-link
        to="/alat"
        class="bg-green-200 hover:bg-green-300 font-bold rounded-sm border border-black px-5 py-2.5 transition"
      >
        Buka Alat Matematika
      </router-link>
      <router-link
        to="/"
        class="bg-white hover:bg-yellow-100 font-bold rounded-sm border border-black px-5 py-2.5 transition"
      >
        Kembali ke Beranda
      </router-link>
    </div>
  </section>
</template>
