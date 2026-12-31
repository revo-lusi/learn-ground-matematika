<script setup>
import { ref, reactive, computed } from 'vue'

const kategoriAktif = ref('Semua')
const daftarKategori = ['Semua', 'Aritmatika', 'Aljabar', 'Statistika']

const features = reactive([
  {
    slug: 'tabel-perkalian-generator',
    title: 'Tabel Matematika Generator',
    category: 'Aritmatika',
    tier: 'Gratis',
    desc: 'Buat tabel perkalian, penjumlahan, pengurangan, hingga pembagian otomatis dengan rentang baris dan kolom kustom.',
    available: true,
  },
  {
    slug: 'soal-aljabar-generator',
    title: 'Generator Soal Aljabar',
    category: 'Aljabar',
    tier: 'Gratis',
    desc: 'Hasilkan variasi soal persamaan linear satu variabel dengan jawaban bilangan bulat beserta langkah penyelesaiannya.',
    available: true,
  },
  {
    slug: 'statistik-generator',
    title: 'Generator Statistik Dasar',
    category: 'Statistika',
    tier: 'Gratis',
    desc: 'Bangkitkan kumpulan data acak ber-rata-rata bulat lengkap dengan lembar kerja Mean, Median, Modus, dan Jangkauan.',
    available: true,
  },
])

// Menyaring daftar alat otomatis berdasarkan tab kategori yang diklik
const filteredFeatures = computed(() => {
  if (kategoriAktif.value === 'Semua') return features
  return features.filter((item) => item.category === kategoriAktif.value)
})
</script>

<template>
  <section
    class="flex flex-col items-center justify-center gap-5 min-h-screen px-4 py-12"
    id="alat"
  >
    <div class="max-w-2xl text-center">
      <h1 class="text-4xl md:text-5xl font-bold text-black">Alat Bantu Matematika</h1>
      <p class="italic text-black mt-3 text-base md:text-lg">
        Pilih generator di bawah ini untuk membuat tabel, latihan soal, dan lembar kerja matematika
        siap salin, cetak PDF, atau ekspor ke Excel.
      </p>
    </div>

    <!-- Filter Kategori (Siap menampung puluhan alat ke depannya) -->
    <div class="flex flex-wrap justify-center gap-2 mt-2">
      <button
        v-for="kat in daftarKategori"
        :key="kat"
        @click="kategoriAktif = kat"
        :class="
          kategoriAktif === kat ? 'bg-black text-white' : 'bg-white text-black hover:bg-yellow-100'
        "
        class="px-3.5 py-1.5 text-sm font-bold border border-black rounded-sm transition"
      >
        {{ kat }}
      </button>
    </div>

    <!-- Grid Kartu Alat -->
    <div class="card-container grid grid-cols-1 md:grid-cols-3 mx-auto gap-5 max-w-5xl mt-3 w-full">
      <div
        v-for="item in filteredFeatures"
        :key="item.slug"
        class="card bg-white p-5 rounded-sm border border-black flex flex-col justify-between text-left"
      >
        <div>
          <!-- Baris Label Kategori & Tier (Gaya kotak tegas border-black) -->
          <div class="flex justify-between items-center gap-2 mb-3 pb-2 border-b border-black">
            <span class="text-xs font-bold uppercase tracking-wide text-black">
              # {{ item.category }}
            </span>
            <span
              :class="item.tier === 'Gratis' ? 'bg-green-200' : 'bg-yellow-200'"
              class="text-xs font-bold px-2 py-0.5 border border-black rounded-sm text-black"
            >
              {{ item.tier }}
            </span>
          </div>

          <h2 class="title font-bold text-lg text-black">{{ item.title }}</h2>
          <p class="mt-2 text-sm text-black leading-relaxed">{{ item.desc }}</p>
        </div>

        <div class="mt-5">
          <router-link
            v-if="item.available"
            :to="'/alat/' + item.slug"
            class="inline-block w-full text-center bg-green-200 hover:bg-green-300 rounded-sm border border-black px-4 py-2 font-bold transition"
          >
            Buka Alat
          </router-link>

          <span
            v-else
            class="inline-block w-full text-center bg-yellow-100 rounded-sm border border-black px-4 py-2 text-sm italic"
          >
            Segera Hadir
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
