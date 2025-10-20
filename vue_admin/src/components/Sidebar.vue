<template>
  <div class="flex">
    <!-- Sidebar -->
    <aside
      :class="[
        'fixed top-0 left-0 min-h-screen bg-gray-800 shadow-md pt-2 pl-2 pr-2 flex flex-col justify-between',
        isOpen ? 'w-64' : 'w-24 items-center',
      ]"
    >
      <div>
        <div class="relative flex items-center group justify-between p-2">
          <img
            :src="logo"
            class="w-12 h-12 rounded-full object-cover cursor-pointer"
            :class="!isOpen ? 'group-hover:opacity-0' : ''"
            @click="isOpen = !isOpen"
            alt="logo"
          />
          <button
            v-if="isOpen"
            @click="isOpen = !isOpen"
            class="border-2 border-gray-300 rounded-md cursor-pointer"
          >
            <Icon icon="mdi:chevron-left" class="text-white w-8 h-8" />
          </button>
          <button
            v-else
            @click="isOpen = !isOpen"
            class="absolute hidden items-center group-hover:flex border-2 border-gray-300 rounded-md cursor-pointer"
          >
            <Icon icon="mdi:chevron-right" class="text-white w-8 h-8" />
          </button>
        </div>

        <!-- Menu -->
        <nav class="mt-2">
          <router-link
            to="/"
            :class="[
              'flex text-white items-center cursor-pointer rounded-md p-2',
              ['/'].includes($route.path) ? 'bg-gray-700' : 'hover:bg-gray-700',
            ]"
          >
            <Icon icon="mdi:home-outline" class="w-9 h-9" />
            <span v-if="isOpen" class="ml-2 text-lg font-medium"
              >Trang chủ</span
            >
          </router-link>

          <router-link
            to="/books"
            :class="[
              'flex text-white items-center cursor-pointer rounded-md p-2',
              ['/books'].includes($route.path)
                ? 'bg-gray-700'
                : 'hover:bg-gray-700',
            ]"
          >
            <Icon icon="mdi:book-open-page-variant" class="w-8 h-8" />
            <span v-if="isOpen" class="ml-3 text-lg font-medium"
              >Quản lý sách</span
            >
          </router-link>

          <router-link
            to="/readers"
            :class="[
              'flex text-white items-center cursor-pointer rounded-md p-2',
              ['/readers'].includes($route.path)
                ? 'bg-gray-700'
                : 'hover:bg-gray-700',
            ]"
          >
            <Icon icon="mdi:account-multiple-outline" class="w-8 h-8" />
            <span v-if="isOpen" class="ml-3 text-lg font-medium"
              >Quản lý đọc giả</span
            >
          </router-link>
          <router-link v-if="role=='Admin'"
            to="/employees"
            :class="[
              'flex text-white items-center cursor-pointer rounded-md p-2',
              ['/employees'].includes($route.path)
                ? 'bg-gray-700'
                : 'hover:bg-gray-700',
            ]"
          >
            <Icon icon="mdi:face-agent" class="w-8 h-8" />
            <span v-if="isOpen" class="ml-3 text-lg font-medium"
              >Quản lý nhân viên</span
            >
          </router-link>

          <router-link
            to="/trackingBook"
            :class="[
              'flex text-white items-center cursor-pointer rounded-md p-2',
              [
                '/trackingBook',
                '/censorship',
                '/detailBorrowBook',
                '/acceptBorrowBook',
              ].includes($route.path)
                ? 'bg-gray-700'
                : 'hover:bg-gray-700',
            ]"
          >
            <Icon icon="mdi:bulletin-board" class="w-8 h-8" />
            <span v-if="isOpen" class="ml-3 text-lg font-medium"
              >Mượn sách</span
            >
          </router-link>
        </nav>
      </div>
      <router-link v-if="role == 'Nhân viên'" to="/loginEmployee">
        <button
          @click="removeData"
          :class="['text-white flex items-center p-2 mb-5']"
        >
          <Icon icon="mdi:logout" class="w-9 h-9" />
          <span class="ml-2 text-lg font-medium">Đăng xuất</span>
        </button>
      </router-link>
      <router-link v-else to="/loginAdmin">
        <button
          @click="removeData"
          :class="['text-white flex items-center p-2 mb-5']"
        >
          <Icon icon="mdi:logout" class="w-9 h-9" />
          <span class="ml-2 text-lg font-medium">Đăng xuất</span>
        </button>
      </router-link>
    </aside>

    <!-- Layout content -->
    <div :class="[isOpen ? 'ml-64' : 'ml-24']" class="flex-1 flex flex-col">
      <!-- Navbar -->
      <header class="bg-white shadow-md items-center p-3 flex z-50 relative">
        <nav
          class="flex items-center gap-5 flex-1"
          :class="[
            $route.path === '/books' ||
            $route.path === '/readers' ||
            $route.path === '/employees' ||
            $route.path === '/censorship' ||
            $route.path === '/acceptBorrowBook' ||
            $route.path === '/detailBorrowBook' ||
            $route.path === '/employeeInfor'
              ? 'justify-between'
              : 'justify-end',
          ]"
        >
          <!-- Back button cho books/readers/employees -->
          <div
            v-if="
              ['/employeeInfor'].includes(
                route.path
              )
            "
            class="flex items-center"
          >
            <router-link to="/" class="mr-3">
              <Icon
                icon="mdi:arrow-left-circle-outline"
                class="w-8 h-8 cursor-pointer"
              />
            </router-link>
            <h3 v-if="$route.path === '/books'" class="font-bold text-xl">
              Quản lý sách
            </h3>
            <h3 v-if="$route.path === '/readers'" class="font-bold text-xl">
              Quản lý độc giả
            </h3>
            <h3 v-if="$route.path === '/employees'" class="font-bold text-xl">
              Quản lý nhân viên
            </h3>
            <h3
              v-if="$route.path === '/employeeInfor'"
              class="font-bold text-xl"
            >
              Thông tin cá nhân
            </h3>
          </div>

          <!-- Back button cho censorship/detailBorrowBook -->
          <div
            v-else-if="
              [
                '/censorship',
                '/detailBorrowBook',
                '/acceptBorrowBook',
              ].includes(route.path)
            "
            class="flex items-center"
          >
          
            <router-link to="/trackingBook" class="mr-3">
              <Icon
                icon="mdi:arrow-left-circle-outline"
                class="w-8 h-8 cursor-pointer"
              />
            </router-link>
            <h3 v-if="$route.path === '/censorship'" class="font-bold text-xl">
              Duyệt mượn sách
            </h3>
            <h3
              v-if="$route.path === '/acceptBorrowBook'"
              class="font-bold text-xl"
            >
              Duyệt trả sách
            </h3>
            <h3
              v-if="$route.path === '/detailBorrowBook'"
              class="font-bold text-xl"
            >
              Chi tiết mượn sách
            </h3>
          </div>
          <div v-else></div>

          <!-- Avatar -->
          <router-link to="./employeeInfor">
            <div class="flex items-center justify-center mr-3 cursor-pointer">
              <div
                class="border border-gray-600 p-1 rounded-full bg-gray-600 hover:bg-gray-400 hover:border-gray-400"
              >
                <Icon icon="mdi:account" class="w-7 h-7 text-white" />
              </div>
              <!-- <img :src="avatar" class="w-11 h-11 rounded-full object-cover" alt="avatar" />  -->
            </div>
          </router-link>
        </nav>
      </header>

      <!-- Main content -->
      <main class="pl-10 pr-10 pt-8 pb-8 bg-gray-100 flex-1 min-h-screen">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import logo from "../assets/images/logo.jpg";
// import avatar from "../assets/images/avatar.jpg";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const isOpen = ref(true);
const isLogin = ref(false);
const role = ref("");

onMounted(async () => {
  if (
    localStorage.getItem("employee_id") != null ||
    localStorage.getItem("admin_id") != null
  ) {
    isLogin.value = true;
    role.value = localStorage.getItem("role");
  }
});

function removeData() {
  isLogin.value = false;
  localStorage.removeItem("employee_id");
  localStorage.removeItem("role");
}
</script>
