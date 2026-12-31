<script setup>
import { ref, reactive } from 'vue'

const jumlahData = ref(10)
const rentangMax = ref(20)
const tampilkanKunci = ref(true)
const formatExport = ref('xls')
const isCopied = ref(false)

const dataAcak = reactive([])
const dataTerurut = reactive([])
const hasilStatistik = ref(null)

const generateStatistik = () => {
  dataAcak.length = 0
  dataTerurut.length = 0

  const n = Math.min(Math.max(Number(jumlahData.value) || 10, 5), 20)
  const maxVal = Math.min(Math.max(Number(rentangMax.value) || 20, 5), 100)

  const temp = []
  let sum = 0
  for (let i = 0; i < n - 1; i++) {
    const angka = Math.floor(Math.random() * maxVal) + 1
    temp.push(angka)
    sum += angka
  }

  // Sesuaikan angka terakhir agar total habis dibagi n (Mean pasti bulat)
  const sisaBagi = sum % n
  let angkaTerakhir = sisaBagi === 0 ? n : n - sisaBagi
  while (angkaTerakhir <= maxVal - n && Math.random() > 0.5) {
    angkaTerakhir += n
  }

  temp.push(angkaTerakhir)
  sum += angkaTerakhir

  temp.forEach((v) => dataAcak.push(v))
  const sorted = [...temp].sort((a, b) => a - b)
  sorted.forEach((v) => dataTerurut.push(v))

  const mean = sum / n
  const mid = Math.floor(n / 2)
  const median = n % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2

  const frekuensi = {}
  let maxFrek = 0
  sorted.forEach((num) => {
    frekuensi[num] = (frekuensi[num] || 0) + 1
    if (frekuensi[num] > maxFrek) maxFrek = frekuensi[num]
  })

  let modus = 'Tidak ada (semua muncul sama banyak)'
  if (maxFrek > 1) {
    const daftarModus = Object.keys(frekuensi).filter((k) => frekuensi[k] === maxFrek)
    modus = `${daftarModus.join(', ')} (muncul ${maxFrek}×)`
  }

  const min = sorted[0]
  const max = sorted[n - 1]
  const jangkauan = max - min

  hasilStatistik.value = { n, sum, mean, median, modus, min, max, jangkauan }
}

const copyData = async () => {
  if (!hasilStatistik.value) return
  const h = hasilStatistik.value

  let teks = `LEMBAR KERJA STATISTIK DASAR (${h.n} DATA)\n`
  teks += `Perintah: Tentukan nilai Mean, Median, Modus, dan Jangkauan dari data berikut!\n`
  teks += `Data Acak: ${dataAcak.join(', ')}\n\n`

  if (tampilkanKunci.value) {
    teks += `--- KUNCI & PEMBAHASAN ---\n`
    teks += `Data Terurut: ${dataTerurut.join(', ')}\n`
    teks += `Mean (Rata-rata): ${h.sum} ÷ ${h.n} = ${h.mean}\n`
    teks += `Median (Nilai Tengah): ${h.median}\n`
    teks += `Modus: ${h.modus}\n`
    teks += `Jangkauan (Range): ${h.max} - ${h.min} = ${h.jangkauan}\n`
  } else {
    teks += `--- LEMBAR JAWABAN ---\n`
    teks += `Data Terurut          : ........................................\n`
    teks += `Mean (Rata-rata)      : ........................................\n`
    teks += `Median (Nilai Tengah) : ........................................\n`
    teks += `Modus                 : ........................................\n`
    teks += `Jangkauan (Range)     : ........................................\n`
  }

  try {
    await navigator.clipboard.writeText(teks)
    isCopied.value = true
    setTimeout(() => (isCopied.value = false), 2000)
  } catch {
    alert('Gagal menyalin data.')
  }
}

const exportExcel = () => {
  const h = hasilStatistik.value
  const thStyle =
    'border: 1px solid #000000; padding: 8px 12px; font-weight: bold; background-color: #000000; color: #ffffff; text-align: left;'
  const tdStyle =
    'border: 1px solid #000000; padding: 8px 12px; text-align: left; min-width: 220px;'

  const isiKolom = (nilaiKunci) => (tampilkanKunci.value ? nilaiKunci : '&nbsp;')

  let html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" 
          xmlns:x="urn:schemas-microsoft-com:office:excel" 
          xmlns="http://w3.org">
    <head><meta charset="utf-8" /></head>
    <body>
      <p><strong>Perintah:</strong> Tentukan nilai Mean, Median, Modus, dan Jangkauan dari data berikut!</p>
      <table style="border-collapse: collapse; font-family: Arial, sans-serif;">
        <thead>
          <tr>
            <th style="${thStyle}">Komponen</th>
            <th style="${thStyle}">${tampilkanKunci.value ? 'Hasil & Pembahasan' : 'Jawaban Siswa'}</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="${tdStyle}; font-weight: bold;">Data Acak (${h.n} data)</td><td style="${tdStyle}">${dataAcak.join(', ')}</td></tr>
          <tr><td style="${tdStyle}; font-weight: bold;">Data Terurut</td><td style="${tdStyle}">${isiKolom(dataTerurut.join(', '))}</td></tr>
          <tr><td style="${tdStyle}; font-weight: bold;">Mean (Rata-rata)</td><td style="${tdStyle}; font-weight: bold;">${isiKolom(h.mean)}</td></tr>
          <tr><td style="${tdStyle}; font-weight: bold;">Median (Nilai Tengah)</td><td style="${tdStyle}; font-weight: bold;">${isiKolom(h.median)}</td></tr>
          <tr><td style="${tdStyle}; font-weight: bold;">Modus</td><td style="${tdStyle}; font-weight: bold;">${isiKolom(h.modus)}</td></tr>
          <tr><td style="${tdStyle}; font-weight: bold;">Jangkauan (Range)</td><td style="${tdStyle}; font-weight: bold;">${isiKolom(h.jangkauan)}</td></tr>
        </tbody>
      </table>
    </body>
    </html>
  `

  const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `lembar_statistik_${h.n}_data.xls`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

const exportCsv = () => {
  const h = hasilStatistik.value
  const rows = [
    ['Keterangan', 'Nilai'],
    [`"Data Acak (${h.n} data)"`, `"${dataAcak.join(', ')}"`],
  ]

  if (tampilkanKunci.value) {
    rows.push(
      ['"Data Terurut"', `"${dataTerurut.join(', ')}"`],
      ['"Jumlah Total"', h.sum],
      ['"Mean (Rata-rata)"', h.mean],
      ['"Median (Nilai Tengah)"', h.median],
      ['"Modus"', `"${h.modus}"`],
      ['"Jangkauan"', h.jangkauan],
    )
  }

  const csvContent = rows.map((r) => r.join(',')).join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `lembar_statistik_${h.n}_data.csv`)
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
    <!-- Form Pengaturan -->
    <form
      @submit.prevent="generateStatistik"
      class="print:hidden mx-auto p-5 flex flex-col bg-yellow-100 rounded-sm border border-black max-w-lg gap-3"
    >
      <h2 class="text-xl font-bold border-b border-black pb-2">Generator Statistik Dasar</h2>

      <label class="font-medium">Jumlah Data (5 – 20):</label>
      <input
        v-model="jumlahData"
        type="number"
        min="5"
        max="20"
        class="border border-black rounded-sm p-1.5 bg-white"
      />

      <label class="font-medium">Batas Nilai Maksimal (5 – 100):</label>
      <input
        v-model="rentangMax"
        type="number"
        min="5"
        max="100"
        class="border border-black rounded-sm p-1.5 bg-white"
      />

      <label class="flex items-center gap-2 font-medium cursor-pointer mt-1">
        <input type="checkbox" v-model="tampilkanKunci" class="w-4 h-4 accent-black" />
        <span>Tampilkan Kunci & Langkah Penyelesaian</span>
      </label>

      <button
        type="submit"
        class="bg-green-200 hover:bg-green-300 font-medium rounded-sm border border-black p-2 mt-1 transition"
      >
        Buat Data & Hitung
      </button>
    </form>

    <!-- Area Lembar Kerja -->
    <div
      v-if="hasilStatistik"
      class="mx-auto max-w-3xl mt-6 print:mt-0 bg-white border border-black p-6 rounded-sm print:border-none print:p-0"
    >
      <div class="border-b-2 border-black pb-3 mb-5 text-center">
        <h1 class="text-2xl font-bold text-black">Lembar Kerja Statistik Dasar</h1>
        <p class="text-sm mt-1">
          Tentukan nilai <strong>Mean</strong>, <strong>Median</strong>, <strong>Modus</strong>, dan
          <strong>Jangkauan</strong> dari sekumpulan data berikut!
        </p>
      </div>

      <!-- Kotak Deret Data Acak -->
      <div class="p-4 border border-black rounded-sm bg-yellow-50 print:bg-white mb-5">
        <p class="font-bold text-sm mb-2">Diketahui {{ hasilStatistik.n }} data sebagai berikut:</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(angka, idx) in dataAcak"
            :key="idx"
            class="border border-black bg-white px-3 py-1 font-bold rounded-sm"
          >
            {{ angka }}
          </span>
        </div>
      </div>

      <!-- Tabel Lembar Kerja (Terisi jika kunci dicentang, kosong siap isi jika tidak) -->
      <div class="overflow-x-auto">
        <table class="w-full border border-black text-left bg-white">
          <thead>
            <tr>
              <th class="border border-black p-2.5 bg-black text-white w-1/3">Komponen</th>
              <th class="border border-black p-2.5 bg-black text-white">
                {{ tampilkanKunci ? 'Hasil & Pembahasan' : 'Jawaban Siswa' }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-black p-2.5 font-bold">Data Terurut</td>
              <td class="border border-black p-2.5 h-10">
                <span v-if="tampilkanKunci">{{ dataTerurut.join(', ') }}</span>
              </td>
            </tr>
            <tr>
              <td class="border border-black p-2.5 font-bold">Mean (Rata-rata)</td>
              <td class="border border-black p-2.5 h-10">
                <span v-if="tampilkanKunci">
                  {{ hasilStatistik.sum }} ÷ {{ hasilStatistik.n }} =
                  <strong>{{ hasilStatistik.mean }}</strong>
                </span>
              </td>
            </tr>
            <tr>
              <td class="border border-black p-2.5 font-bold">Median (Nilai Tengah)</td>
              <td class="border border-black p-2.5 h-10">
                <strong v-if="tampilkanKunci">{{ hasilStatistik.median }}</strong>
              </td>
            </tr>
            <tr>
              <td class="border border-black p-2.5 font-bold">Modus</td>
              <td class="border border-black p-2.5 h-10">
                <strong v-if="tampilkanKunci">{{ hasilStatistik.modus }}</strong>
              </td>
            </tr>
            <tr>
              <td class="border border-black p-2.5 font-bold">Jangkauan (Range)</td>
              <td class="border border-black p-2.5 h-10">
                <span v-if="tampilkanKunci">
                  {{ hasilStatistik.max }} − {{ hasilStatistik.min }} =
                  <strong>{{ hasilStatistik.jangkauan }}</strong>
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Grup Tombol Aksi -->
    <div
      v-if="hasilStatistik"
      class="print:hidden flex flex-wrap justify-center items-center gap-3 mt-5"
    >
      <button
        class="bg-blue-200 hover:bg-blue-300 font-medium rounded-sm border border-black px-4 py-2 transition"
        @click="copyData"
      >
        {{ isCopied ? '✓ Tersalin!' : 'Copy Lembar Kerja' }}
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
