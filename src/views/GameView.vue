<template>
  <section
    class="flex flex-col items-center justify-center gap-6 min-h-screen px-4 py-12"
    id="game"
  >
    <div class="max-w-2xl text-center">
      <span
        class="inline-block bg-yellow-100 border border-black rounded-sm px-3 py-1 text-xs font-bold uppercase tracking-wide mb-3"
      >
        Segera Hadir
      </span>
      <h1 class="text-4xl md:text-5xl font-bold text-black">Game Edukasi Matematika</h1>
      <p class="italic text-black mt-3 text-base md:text-lg">
        Latih kecepatan berhitung dan intuisi geometri langsung di browser tanpa perlu kertas
        coretan.
      </p>
    </div>

    <!-- Kotak Pratinjau Rencana Game -->
    <div class="bg-white border border-black rounded-sm p-6 max-w-2xl w-full text-left">
      <h2 class="font-bold text-lg border-b border-black pb-2 mb-3">
        Daftar Game yang Sedang Dikembangkan:
      </h2>
      <ul class="space-y-2.5 text-sm text-black">
        <li class="flex items-start gap-2">
          <span class="font-bold">01.</span>
          <div>
            <strong>Quadrant & Coordinate Sniper:</strong> Tembak target pada bidang Kartesius
            berdasarkan petunjuk koordinat dan kuadran.
          </div>
        </li>
        <li class="flex items-start gap-2">
          <span class="font-bold">02.</span>
          <div>
            <strong>Vector Step Navigator:</strong> Susun langkah pergeseran vektor untuk
            mengarahkan bidak menuju titik tujuan.
          </div>
        </li>
        <li class="flex items-start gap-2">
          <span class="font-bold">03.</span>
          <div>
            <strong>Pythagoras Radar:</strong> Perkirakan jarak sisi miring dan panjang lintasan
            terpendek secara visual.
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
