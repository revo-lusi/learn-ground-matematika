<template>
  <section
    class="flex flex-col items-center justify-center gap-5 min-h-screen px-4 py-12"
    id="home"
  >
    <div class="max-w-3xl text-center">
      <h1 class="text-4xl md:text-5xl font-bold text-black leading-tight">
        Halo, selamat datang di Learn Ground!
      </h1>
      <p class="italic text-black mt-4 text-base md:text-lg max-w-2xl mx-auto">
        Platform alat bantu otomatis, latihan interaktif, dan materi terstruktur untuk mempermudah
        belajar serta mengajar matematika sehari-hari.
      </p>
    </div>

    <!-- Grup Tombol Utama -->
    <div class="flex flex-wrap justify-center gap-4 mt-3">
      <router-link
        to="/alat"
        class="border border-black px-5 py-3 font-bold bg-green-200 hover:bg-green-300 rounded-sm transition"
      >
        Buka Katalog Alat
      </router-link>

      <router-link
        to="/belajar"
        class="border border-black px-5 py-3 font-bold bg-yellow-200 hover:bg-yellow-300 rounded-sm transition"
      >
        Lihat Jalur Belajar
      </router-link>
    </div>

    <!-- Ringkasan Fitur Singkat (3 Kartu Selaras Gaya AlatView) -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl w-full mt-8">
      <div class="bg-white p-4 rounded-sm border border-black text-center">
        <h2 class="font-bold text-lg">Alat Generator</h2>
        <p class="text-sm mt-2">
          Buat tabel matematika, soal aljabar, dan lembar statistik otomatis siap cetak atau ekspor
          ke Excel.
        </p>
      </div>

      <div class="bg-white p-4 rounded-sm border border-black text-center">
        <h2 class="font-bold text-lg">Game Interaktif</h2>
        <p class="text-sm mt-2">
          Asah logika dan kecepatan berhitung lewat permainan matematika langsung di browser.
        </p>
      </div>

      <div class="bg-white p-4 rounded-sm border border-black text-center">
        <h2 class="font-bold text-lg">Materi Terstruktur</h2>
        <p class="text-sm mt-2">
          Pelajari konsep dasar matematika langkah demi langkah secara ringkas dan mudah dipahami.
        </p>
      </div>
    </div>
  </section>
</template>
