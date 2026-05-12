import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AllListPage from '../views/myshopList/AllList.vue'
import TodoAllList from '../views/MyList/AllList.vue'
import HomePage from '../views/HomePage.vue'
import LoginPage from '../views/LoginPage.vue'
 

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home', 
    component: HomeView
  },
  {
    path: '/about/:name?/:age?',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component:AllListPage
  },
  {
    path : '/allList',
    name : 'allList',
    component : () => import(/* webpackChunk Name: "allList" */ '../views/myshopList/AllList.vue')
  },
  {
    path : '/todoallList',
    name : 'todoallList',
    component : TodoAllList
  },
  {
    path:'/homePage',
    name : 'homePage',
    component : HomePage,
    beforeEnter : (to,from,next) => {
      console.log(from)
      if(from.name === 'loginPage'){
        next();
      }else{
        next('/loginPage')
      }
    }
  },
  {
    path:'/loginPage',
    name : 'loginPage',
    component : LoginPage
  }


]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
