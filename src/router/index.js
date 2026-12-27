import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import NatasyaSpaceView from '../views/NatasyaSpaceView.vue'
import ContactView from '../views/ContactView.vue'
import ZafiraSpaceView from '../views/ZafiraSpaceView.vue'
import RuthSpaceView from '../views/RuthSpaceView.vue'
import NatasyaProjectDetailView from '../views/NatasyaProjectDetailView.vue'
import ZafiraProjectDetailView from '../views/ZafiraProjectDetailView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
    path: '/ruang-ide/natasya',
    name: 'ruang-ide-natasya',
    component: NatasyaSpaceView,
  },
    {
    path: '/contact',
    name: 'contact',
    component: ContactView,
  },
  {
  path: '/ruang-ide/zafira',
  name: 'zafira-space',
  component: ZafiraSpaceView,
},
{
  path: '/ruang-ide/ruth',
  name: 'ruth-space',
  component: RuthSpaceView,
},
{
  path: '/ruang-ide/natasya/:id',
  name: 'natasya-project-detail',
  component: NatasyaProjectDetailView,
},
{
  path: '/ruang-ide/zafira/:id',
  name: 'zafira-project-detail',
  component: ZafiraProjectDetailView,
}
  ],
})

export default router
