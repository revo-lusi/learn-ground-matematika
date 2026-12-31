<script setup>
import { ref } from 'vue'

const sidebarOpen = ref(false)
const links = [
  { label: 'Alat', to: '/alat' },
  { label: 'Game', to: '/game' },
  { label: 'Belajar', to: '/belajar' },
]

function closeSidebar() {
  sidebarOpen.value = false
}
</script>

<template>
  <!-- Tambah border-b border-black agar selaras dengan gaya kartu & form -->
  <header class="sticky min-w-full top-0 z-40 p-1 bg-green-100 border-b border-black print:hidden">
    <div class="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
      <div class="flex min-h-16 items-center justify-between gap-x-4">
        <RouterLink to="/" class="text-lg font-bold sm:text-xl">
          Matematika | Learn Ground
        </RouterLink>

        <!-- Menu Desktop -->
        <nav
          aria-label="Menu utama"
          class="hidden items-center justify-stretch gap-x-2 md:flex lg:gap-x-5 m-0"
        >
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            active-class="bg-white border border-black underline"
            class="rounded-sm px-3 py-1.5 font-bold hover:bg-white hover:text-black hover:underline transition"
          >
            {{ link.label }}
          </RouterLink>
        </nav>

        <!-- Tombol Hamburger Mobile -->
        <button
          type="button"
          aria-label="Buka menu"
          :aria-expanded="sidebarOpen"
          @click="sidebarOpen = true"
          class="rounded-sm border border-transparent hover:border-black p-2 hover:bg-white md:hidden"
        >
          <svg
            class="h-7 w-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Overlay Gelap -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 z-40 bg-black/50 md:hidden"
      @click="closeSidebar"
      aria-hidden="true"
    ></div>

    <!-- Sidebar Mobile -->
    <aside
      class="fixed inset-y-0 left-0 z-50 w-64 bg-green-50 border-r border-black transition-transform duration-300 md:hidden"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full'"
      :aria-hidden="!sidebarOpen"
      :inert="!sidebarOpen"
    >
      <div class="flex h-16 items-center justify-between border-b border-black bg-green-100 px-4">
        <span class="text-lg font-bold text-black">Matematika | Learn Ground</span>
        <button
          type="button"
          aria-label="Tutup menu"
          @click="closeSidebar"
          class="rounded-sm p-1.5 hover:bg-white border border-transparent hover:border-black"
        >
          <svg
            class="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m6 18 12-12M6 6l12 12"
            />
          </svg>
        </button>
      </div>
      <nav aria-label="Menu utama" class="flex flex-col gap-2 p-4">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          @click="closeSidebar"
          active-class="bg-white border border-black font-bold"
          class="rounded-sm px-3 py-2 font-medium text-black hover:bg-white"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
    </aside>
  </header>
</template>
