import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AlatView from '../views/AlatView.vue'
import GameView from '../views/GameView.vue'
import BelajarView from '../views/BelajarView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/alat', component: AlatView },
    { path: '/game', component: GameView },
    { path: '/belajar', component: BelajarView },

    // Features (lazy-load agar ringan walau fitur bertambah)
    {
      path: '/alat/tabel-perkalian-generator',
      component: () => import('@/features/tabel-perkalian-generator/TabelPerkalianGenerator.vue'),
    },
    {
      path: '/alat/soal-aljabar-generator',
      component: () => import('@/features/soal-aljabar-generator/SoalAljabarGenerator.vue'),
    },
    {
      path: '/alat/statistik-generator',
      component: () => import('@/features/statistik-generator/StatistikGenerator.vue'),
    },
  ],
  // Otomatis kembali ke posisi paling atas setiap pindah halaman
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
