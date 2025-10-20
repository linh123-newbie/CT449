import HomeView from '../views/HomeView.vue'
import UserView from '../views/UserView.vue'
import ReportView from '../views/ReportView.vue'
import BookCrudView from '../views/BookCrudView.vue'
import ReaderCrudView from '../views/ReaderCrudView.vue'
import EmployeeCrudView from '../views/EmployeeCrudView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import TrackingBookView from '../views/TrackingBookView.vue'
import CensorshipView from '../views/CensorshipView.vue'
import DetailBorrowBookView from '../views/DetailBorrowBookView.vue'
import LoginEmployeeView from '../views/LoginEmployeeView.vue'
import LoginAdminView from '../views/LoginAdminView.vue'

import Sidebar from '../components/Sidebar.vue'
import AcceptBorrowBookView from '../views/AcceptBorrowBookView.vue'
import EmployeeInfor from '../views/EmployeeInfor.vue'
const routes = [

  {
    path: "/",
    component: Sidebar,
    meta: { requiresAuth: true },
    children: [
      { path: "", name: "HomeAdmin", component: HomeView },
      { path: "users", name: "User", component: UserView },
      { path: "reports", name: "Report", component: ReportView },
      { path: "books", name: "Book", component: BookCrudView },
      { path: "readers", name: "Reader", component: ReaderCrudView },
      { path: "employees", name: "Employee", component: EmployeeCrudView },
      { path: "trackingBook", name: "TrackingBook", component: TrackingBookView },
      { path: "censorship", name: "Censorship", component: CensorshipView },
      { path: "detailBorrowBook", name: "DetailBorrowBook", component: DetailBorrowBookView },
      { path: "acceptBorrowBook", name: "AcceptBorrowBook", component: AcceptBorrowBookView },
      { path: "employeeInfor", name: "EmployeeInfor", component: EmployeeInfor },
    ],
  },
  // login routes (không dùng layout)
  { path: "/loginEmployee", name: "LoginEmployee", component: LoginEmployeeView },
  { path: "/loginAdmin", name: "LoginAdmin", component: LoginAdminView },
  // { path: "/login", name: "Login", component: LoginView },

]
const route = createRouter({
  history: createWebHistory(),
  routes
})

route.beforeEach((to, from, next) => {
  const employeeId = localStorage.getItem('employee_id');

  if (to.meta.requiresAuth) {
    if (!employeeId) {
      return next({ name: "LoginEmployee" });
    }
    if (!employeeId) {
      return next({ name: "LoginAdmin" });
    }
  }
  if (to.name === 'LoginAdmin' && employeeId) return next('/');
  if (to.name === 'LoginEmployee' && employeeId) return next('/');
  next();
});

export default route