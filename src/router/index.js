import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CompaniesView from '../views/CompaniesView.vue'
import SalariesView from '../views/SalariesView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/companies', component: CompaniesView },
  { path: '/salaries', component: SalariesView },
]

export default createRouter({
  history: createWebHashHistory(),
  routes
})
