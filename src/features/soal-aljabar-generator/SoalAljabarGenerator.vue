<script setup>
import { ref, reactive } from 'vue'

const jumlahSoal = ref(10)
const tingkatKesulitan = ref('dasar') // 'dasar', 'menengah', 'campuran'
const tampilkanKunci = ref(true)
const isCopied = ref(false)
const daftarSoal = reactive([])

// Helper angka acak bulat antara min dan max (tidak boleh 0 agar variabel tidak hilang)
const randomNonZero = (min, max) => {
  let num = 0
  while (num === 0) {
    num = Math.floor(Math.random() * (max - min + 1)) + min
  }
  return num
}

// Helper format tanda tambah/kurang agar tidak muncul "+ -5"
const formatKonstanta = (n) => (n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`)

const generateSoal = () => {
  daftarSoal.length = 0
  // Batasi maksimal 15 soal untuk fitur gratis
  const total = Math.min(Math.max(Number(jumlahSoal.value) || 5, 1), 15)

  for (let i = 1; i <= total; i++) {
    const tipe =
      tingkatKesulitan.value === 'campuran'
        ? Math.random() > 0.5
          ? 'dasar'
          : 'menengah'
        : tingkatKesulitan.value

    if (tipe === 'dasar') {
      // Bentuk: ax + b = c
      const a = randomNonZero(2, 9)
      const x = randomNonZero(-10, 10)
      const b = randomNonZero(-15, 15)
      const c = a * x + b

      daftarSoal.push({
        nomor: i,
        pertanyaan: `${a}x ${formatKonstanta(b)} = ${c}`,
        kunci: `x = ${x}`,
        langkah: `${a}x = ${c} ${formatKonstanta(-b)} → ${a}x = ${c - b} → x = ${x}`,
      })
    } else {
      // Bentuk: ax + b = cx + d (pastikan a !== c agar ada solusi tunggal)
      const a = randomNonZero(3, 10)
      let c = randomNonZero(1, 8)
      if (a === c) c += 1

      const x = randomNonZero(-8, 8)
      const b = randomNonZero(-12, 12)
      const d = (a - c) * x + b

      daftarSoal.push({
        nomor: i,
        pertanyaan: `${a}x ${formatKonstanta(b)} = ${c === 1 ? '' : c}x ${formatKonstanta(d)}`,
        kunci: `x = ${x}`,
        langkah: `(${a} - ${c})x = ${d} ${formatKonstanta(-b)} → ${a - c}x = ${d - b} → x = ${x}`,
      })
    }
  }
}

const copySoal = async () => {
  let teks = 'LATIHAN SOAL PERSAMAAN LINEAR SATU VARIABEL\n\n'
  daftarSoal.forEach((s) => {
    teks += `${s.nomor}. Tentukan nilai x dari: ${s.pertanyaan}\n`
  })

  if (tampilkanKunci.value) {
    teks += '\n--- KUNCI JAWABAN ---\n'
    daftarSoal.forEach((s) => {
      teks += `${s.nomor}. ${s.kunci} (${s.langkah})\n`
    })
  }

  try {
    await navigator.clipboard.writeText(teks)
    isCopied.value = true
    setTimeout(() => (isCopied.value = false), 2000)
  } catch {
    alert('Gagal menyalin soal.')
  }
}

const formatExport = ref('xls')

const exportExcel = () => {
  const thStyle =
    'border: 1px solid #000000; padding: 8px 12px; font-weight: bold; background-color: #000000; color: #ffffff; text-align: center;'
  const tdStyle = 'border: 1px solid #000000; padding: 8px 12px; text-align: left;'

  let html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" 
          xmlns:x="urn:schemas-microsoft-com:office:excel" 
          xmlns="http://w3.org">
    <head><meta charset="utf-8" /></head>
    <body>
      <table style="border-collapse: collapse; font-family: Arial, sans-serif;">
        <thead>
          <tr>
            <th style="${thStyle}">No</th>
            <th style="${thStyle}">Persamaan</th>
            ${tampilkanKunci.value ? `<th style="${thStyle}">Kunci Jawaban</th><th style="${thStyle}">Langkah Penyelesaian</th>` : ''}
          </tr>
        </thead>
        <tbody>
          ${daftarSoal
            .map(
              (s) => `
            <tr>
              <td style="${tdStyle}; text-align: center;">${s.nomor}</td>
              <td style="${tdStyle}">${s.pertanyaan}</td>
              ${tampilkanKunci.value ? `<td style="${tdStyle}; font-weight: bold;">${s.kunci}</td><td style="${tdStyle}">${s.langkah}</td>` : ''}
            </tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </body>
    </html>
  `

  const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `soal_aljabar_${tingkatKesulitan.value}.xls`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

const exportCsv = () => {
  const headers = tampilkanKunci.value
    ? ['No', 'Persamaan', 'Kunci Jawaban', 'Langkah Penyelesaian']
    : ['No', 'Persamaan']

  const rows = daftarSoal.map((s) =>
    tampilkanKunci.value
      ? [s.nomor, `"${s.pertanyaan}"`, `"${s.kunci}"`, `"${s.langkah}"`].join(',')
      : [s.nomor, `"${s.pertanyaan}"`].join(','),
  )

  const csvContent = [headers.join(','), ...rows].join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `soal_aljabar_${tingkatKesulitan.value}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

const handleExport = () => {
  if (formatExport.value === 'xls') exportExcel()
  else if (formatExport.value === 'csv') exportCsv()
  else if (formatExport.value === 'pdf') window.print()
}
</script>

<template>
  <div
    class="container mt-5 min-h-screen px-4 pb-10 print:mt-0 print:pb-0 print:min-h-0 print:max-w-none print:p-8"
  >
    <!-- Form Pengaturan (Tersembunyi saat print) -->
    <form
      @submit.prevent="generateSoal"
      class="print:hidden mx-auto p-5 flex flex-col bg-yellow-100 rounded-sm border border-black max-w-lg gap-3"
    >
      <h2 class="text-xl font-bold border-b border-black pb-2">Generator Soal Aljabar (PLSV)</h2>

      <label class="font-medium">Jumlah Soal (Maks. 15):</label>
      <input
        v-model="jumlahSoal"
        type="number"
        min="1"
        max="15"
        class="border border-black rounded-sm p-1.5 bg-white"
      />

      <label class="font-medium">Bentuk Persamaan:</label>
      <select v-model="tingkatKesulitan" class="border border-black rounded-sm p-1.5 bg-white">
        <option value="dasar">Dasar (ax + b = c)</option>
        <option value="menengah">Menengah (ax + b = cx + d)</option>
        <option value="campuran">Campuran</option>
      </select>

      <label class="flex items-center gap-2 font-medium cursor-pointer mt-1">
        <input type="checkbox" v-model="tampilkanKunci" class="w-4 h-4 accent-black" />
        <span>Tampilkan Kunci & Langkah Penyelesaian</span>
      </label>

      <button
        type="submit"
        class="bg-green-200 hover:bg-green-300 font-medium rounded-sm border border-black p-2 mt-1 transition"
      >
        Buat Soal
      </button>
    </form>

    <!-- Area Lembar Soal -->
    <div
      v-if="daftarSoal.length > 0"
      class="mx-auto max-w-3xl mt-6 print:mt-0 bg-white border border-black p-6 rounded-sm print:border-none print:p-0"
    >
      <div class="border-b-2 border-black pb-3 mb-5 text-center">
        <h1 class="text-2xl font-bold text-black">Lembar Latihan Soal Aljabar</h1>
        <p class="text-sm mt-1">
          Tentukan nilai variabel <strong>x</strong> dari setiap persamaan berikut!
        </p>
      </div>

      <!-- Daftar Soal 2 Kolom agar hemat kertas saat di-print -->
      <div class="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-4">
        <div
          v-for="item in daftarSoal"
          :key="item.nomor"
          class="p-3 border border-black rounded-sm bg-white"
        >
          <p class="font-bold text-black">{{ item.nomor }}. &nbsp; {{ item.pertanyaan }}</p>

          <div v-if="tampilkanKunci" class="mt-2 pt-2 border-t border-dashed border-black text-sm">
            <p class="font-bold text-green-800">Kunci: {{ item.kunci }}</p>
            <p class="text-xs mt-0.5 text-gray-700">Cara: {{ item.langkah }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Grup Tombol Aksi (Tersembunyi saat print) -->
    <!-- Grup Tombol Aksi (Tersembunyi saat print) -->
    <div
      v-if="daftarSoal.length > 0"
      class="print:hidden flex flex-wrap justify-center items-center gap-3 mt-5"
    >
      <button
        class="bg-blue-200 hover:bg-blue-300 font-medium rounded-sm border border-black px-4 py-2 transition"
        @click="copySoal"
      >
        {{ isCopied ? '✓ Soal Tersalin!' : 'Copy Soal' }}
      </button>

      <div class="flex items-center border border-black rounded-sm overflow-hidden bg-white">
        <select
          v-model="formatExport"
          class="px-3 py-2 bg-white text-sm font-medium focus:outline-none"
        >
          <option value="xls">Excel (.xls) — Ber-style</option>
          <option value="csv">CSV (.csv) — Data Mentah</option>
          <option value="pdf">PDF (.pdf) — Siap Cetak</option>
        </select>
        <button
          class="bg-green-200 hover:bg-green-300 font-medium px-4 py-2 border-l border-black transition"
          @click="handleExport"
        >
          Export
        </button>
      </div>
    </div>
  </div>
</template>
