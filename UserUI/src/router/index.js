import BorrowBook from '@/views/BorrowBook.vue'
import BorrowBookHistory from '@/views/BorrowBookHistory.vue'
import BorrowBookResult from '@/views/BorrowBookResult.vue'
import DetailBooksView from '@/views/DetailBooksView.vue'
import InforView from '@/views/InforView.vue'
import LoginView from '@/views/LoginView.vue'
import MainPageView from '@/views/MainPageView.vue'
import SignupView from '@/views/SignupView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
    path: "/",
    // component: Navbar,
    children:[
      { path: "", name: "Home", component: MainPageView},
      { path: "detailBooks", name: "detailBooks", component: DetailBooksView},
      { path: "borrowBook", name: "borrowBook", component: BorrowBook},
      { path: "infor", name: "detailBook", component: InforView},
      { path: "borrowBookResult", name: "borrowBookResult", component: BorrowBookResult},
      { path: "borrowBookHistory", name: "borrowBookHistory", component: BorrowBookHistory}
    ]
  },
  { path: "/login", name: "Login", component: LoginView },
  { path: "/signup", name: "Signup", component: SignupView },


],
  scrollBehavior(to, from, savedPosition) {
    // nếu dùng nút back/forward thì giữ nguyên vị trí
    if (savedPosition) {
      return savedPosition
    } else {
      // luôn scroll về đầu trang khi chuyển route
      return { left: 0, top: -10 }
    }
  }
})

export default router
