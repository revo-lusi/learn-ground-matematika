<script setup>
import { ref, reactive, computed } from 'vue'

const isMoreThanMax = ref(false)
const xItemsRange = ref('1-10')
const yItemsRange = ref('1-10')
const operasi = ref('*')
const xItems = reactive([])
const yItems = reactive([])

// Simpan range aktif setelah tombol ditekan agar judul tidak berubah sebelum klik 'Buat Tabel'
const activeXRange = ref('')
const activeYRange = ref('')

const renderTable = () => {
  xItems.length = 0
  yItems.length = 0

  const [xStart, xEnd] = xItemsRange.value.split('-').map(Number)
  const [yStart, yEnd] = yItemsRange.value.split('-').map(Number)

  if (xStart + 24 < xEnd || yStart + 24 < yEnd) {
    console.log('masuk')

    isMoreThanMax.value = true
  }

  if (isNaN(xStart) || isNaN(xEnd) || isNaN(yStart) || isNaN(yEnd))
    return alert('Masukkan format yang valid! (contoh: 1-10)')

  const maxX = Math.min(xEnd, xStart + 24)
  const maxY = Math.min(yEnd, yStart + 24)

  for (let i = xStart; i <= maxX; i++) xItems.push(i)
  for (let i = yStart; i <= maxY; i++) yItems.push(i)
}

// Judul dinamis khusus untuk tampilan print
const printTitle = computed(() => {
  const namaOperasi = {
    '*': 'Perkalian',
    '+': 'Penjumlahan',
    '-': 'Pengurangan',
    '/': 'Pembagian',
  }[operasi.value]

  if (activeXRange.value === activeYRange.value) {
    return `Tabel ${namaOperasi} ${activeXRange.value}`
  }
  return `Tabel ${namaOperasi} (${activeXRange.value} × ${activeYRange.value})`
})

const hitungSel = (x, y) => {
  if (operasi.value === '*') return x * y
  if (operasi.value === '+') return x + y
  if (operasi.value === '-') return y - x
  if (operasi.value === '/') return x !== 0 ? Number((y / x).toFixed(2)) : '∞'
}

const isCopied = ref(false)

const copyTable = async () => {
  // 1. Format Teks Biasa (TSV) sebagai cadangan jika di-paste ke Notepad/teks polos
  const headerRow = [operasi.value, ...xItems].join('\t')
  const bodyRows = yItems.map((itemY) => {
    const rowValues = xItems.map((itemX) => hitungSel(itemX, itemY))
    return [itemY, ...rowValues].join('\t')
  })
  const tsvText = [headerRow, ...bodyRows].join('\n')

  // 2. Format HTML dengan Inline Style agar border, bold, dan warna terbawa saat di-paste ke Word/Excel
  const thStyle =
    'border: 1px solid #000000; padding: 6px 10px; font-weight: bold; background-color: #000000; color: #ffffff; text-align: center;'
  const tdStyle = 'border: 1px solid #000000; padding: 6px 10px; text-align: center;'

  let htmlTable = `<table style="border-collapse: collapse; font-family: Arial, sans-serif;">`

  // Header Kolom Atas
  htmlTable += `<thead><tr><th style="${thStyle}">${operasi.value}</th>`
  xItems.forEach((x) => {
    htmlTable += `<th style="${thStyle}">${x}</th>`
  })
  htmlTable += `</tr></thead><tbody>`

  // Isi Baris & Kolom
  yItems.forEach((y) => {
    htmlTable += `<tr><th style="${thStyle}">${y}</th>`
    xItems.forEach((x) => {
      htmlTable += `<td style="${tdStyle}">${hitungSel(x, y)}</td>`
    })
    htmlTable += `</tr>`
  })
  htmlTable += `</tbody></table>`

  try {
    // Kirim kedua format (HTML + Plain Text) ke Clipboard secara bersamaan
    const clipboardItem = new ClipboardItem({
      'text/html': new Blob([htmlTable], { type: 'text/html' }),
      'text/plain': new Blob([tsvText], { type: 'text/plain' }),
    })
    await navigator.clipboard.write([clipboardItem])

    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2000)
  } catch {
    // Fallback otomatis ke teks biasa jika browser lama tidak mendukung ClipboardItem
    await navigator.clipboard.writeText(tsvText)
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2000)
  }
}

const exportCsv = () => {
  // 1. Susun baris header & isi dipisahkan koma (,)
  const headerRow = [`"${operasi.value}"`, ...xItems].join(',')
  const bodyRows = yItems.map((itemY) => {
    const rowValues = xItems.map((itemX) => hitungSel(itemX, itemY))
    return [itemY, ...rowValues].join(',')
  })

  const csvContent = [headerRow, ...bodyRows].join('\n')

  // 2. Buat file Blob & picu unduhan otomatis dengan nama dinamis sesuai judul
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  const fileName = printTitle.value.toLowerCase().replace(/[^a-z0-9]+/g, '_')
  link.setAttribute('href', url)
  link.setAttribute('download', `${fileName}.csv`)

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

const exportExcel = () => {
  const thStyle =
    'border: 1px solid #000000; padding: 8px 12px; font-weight: bold; background-color: #000000; color: #ffffff; text-align: center;'
  const tdStyle = 'border: 1px solid #000000; padding: 8px 12px; text-align: center;'

  // 1. Susun struktur HTML khusus agar dibaca sebagai lembar kerja Excel ber-style
  let html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" 
          xmlns:x="urn:schemas-microsoft-com:office:excel" 
          xmlns="http://w3.org">
    <head><meta charset="utf-8" /></head>
    <body>
      <table style="border-collapse: collapse; font-family: Arial, sans-serif;">
        <thead>
          <tr>
            <th style="${thStyle}">${operasi.value}</th>
            ${xItems.map((x) => `<th style="${thStyle}">${x}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${yItems
            .map(
              (y) => `
            <tr>
              <th style="${thStyle}">${y}</th>
              ${xItems.map((x) => `<td style="${tdStyle}">${hitungSel(x, y)}</td>`).join('')}
            </tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </body>
    </html>
  `

  // 2. Unduh sebagai file .xls dengan MIME type Excel
  const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  const fileName = printTitle.value.toLowerCase().replace(/[^a-z0-9]+/g, '_')
  link.setAttribute('href', url)
  link.setAttribute('download', `${fileName}.xls`)

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

const formatExport = ref('xls') // Default ke Excel ber-style (.xls)

const handleExport = () => {
  if (formatExport.value === 'xls') {
    exportExcel() // Fungsi HTML-Excel ber-style yang sudah kamu buat
  } else if (formatExport.value === 'csv') {
    exportCsv() // Fungsi CSV mentah sebelumnya
  } else if (formatExport.value === 'pdf') {
    window.print()
  }
}
</script>

<template>
  <!-- Saat print: tinggi pas 1 layar kertas (print:h-screen) & konten rata tengah vertikal-horizontal -->
  <div
    class="container mt-5 min-h-screen px-4 print:mt-0 print:max-w-none print:h-screen print:flex print:flex-col print:justify-center print:items-center print:p-10"
  >
    <!-- Form Kontrol (Tersembunyi saat print) -->
    <form
      @submit.prevent="renderTable"
      class="print:hidden mx-auto p-5 flex flex-col bg-yellow-100 rounded-sm max-w-lg gap-3 shadow-sm"
    >
      <label class="font-medium">Pilih Operasi Matematika:</label>
      <select v-model="operasi" class="border rounded p-1.5 bg-white">
        <option value="*">Perkalian (×)</option>
        <option value="+">Penjumlahan (+)</option>
        <option value="-">Pengurangan (-)</option>
        <option value="/">Pembagian (÷)</option>
      </select>

      <label class="font-medium">Masukkan Rentang Kolom (Atas):</label>
      <input
        class="border rounded p-1.5 bg-white"
        type="text"
        placeholder="Misal: 1-10"
        v-model="xItemsRange"
      />

      <label class="font-medium">Masukkan Rentang Baris (Samping):</label>
      <input
        class="border rounded p-1.5 bg-white"
        type="text"
        placeholder="Misal: 1-10"
        v-model="yItemsRange"
      />

      <button
        type="submit"
        class="bg-green-300 hover:bg-green-400 font-medium rounded border p-2 mt-1 transition"
      >
        Buat Tabel
      </button>
    </form>

    <!-- Area Tabel + Heading Print -->
    <div
      v-if="xItems.length > 0 && yItems.length > 0"
      class="overflow-x-auto print:overflow-visible print:flex print:flex-col print:items-center"
    >
      <!-- Heading H1 hanya muncul saat di-print -->
      <h1 class="hidden print:block text-2xl font-bold text-center mb-5 text-black">
        {{ printTitle }}
      </h1>

      <h3
        v-if="isMoreThanMax"
        class="text-lg italic mb-0 mt-4 font-semibold text-center print:hidden"
      >
        Angka terlalu banyak! (rentang maks 25 baris/kolom)
      </h3>

      <table
        class="border p-5 mx-auto mt-6 print:mt-0 text-center bg-white shadow-sm print:shadow-none"
      >
        <thead>
          <tr>
            <th class="border p-2 text-white bg-black">{{ operasi }}</th>
            <th class="border p-2 text-white bg-black" v-for="(item, i) in xItems" :key="i">
              {{ item }}
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="(itemY, iY) in yItems" :key="iY">
            <th class="border p-2 text-white bg-black">{{ itemY }}</th>
            <td class="border p-2" v-for="(itemX, iX) in xItems" :key="iX">
              {{ hitungSel(itemX, itemY) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Grup Tombol Aksi (Tersembunyi saat print) -->
    <div
      v-if="xItems.length > 0 && yItems.length > 0"
      class="print:hidden flex flex-wrap justify-center items-center gap-3 mt-5"
    >
      <!-- Tombol Copy Cepat -->
      <button
        class="bg-blue-200 hover:bg-blue-300 font-medium rounded border px-4 py-2 transition"
        @click="copyTable"
      >
        {{ isCopied ? '✓ Tersalin!' : 'Copy Tabel' }}
      </button>

      <!-- Gabungan Dropdown Format + Tombol Unduh -->
      <div class="flex items-center border rounded overflow-hidden bg-white">
        <select
          v-model="formatExport"
          class="px-3 py-2 bg-white text-sm font-medium focus:outline-none"
        >
          <option value="xls">Excel (.xls) — Ber-style</option>
          <option value="csv">CSV (.csv) — Data Mentah</option>
          <option value="pdf">PDF (.pdf) — Siap Cetak</option>
        </select>
        <button
          class="bg-green-300 hover:bg-green-400 font-medium px-4 py-2 border-l transition"
          @click="handleExport"
        >
          Export
        </button>
      </div>
    </div>
  </div>
</template>

<style>
@media print {
  /* Margin 0 otomatis menghilangkan teks header/footer URL & tanggal bawaan browser */
  @page {
    margin: 0;
  }

  html,
  body,
  #app {
    background: #ffffff !important;
    background-color: #ffffff !important;
    min-height: auto !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  /* Sembunyikan navbar & footer utama website jika ada di App.vue saat print */
  nav,
  header,
  footer {
    display: none !important;
  }

  th {
    background-color: #000000 !important;
    color: #ffffff !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  #__vue-devtools-container__,
  .vue-devtools__anchor,
  [data-v-inspector] {
    display: none !important;
  }
}
</style>
