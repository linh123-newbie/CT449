<template>
  <header class="navbar bg-white shadow-md items-center p-3 flex">
    <nav
      class="flex items-center gap-5 flex-1"
      :class="[
        pros.isOpen ? 'ml-64' : 'ml-24',
        $route.path === '/books' ||
        $route.path === '/readers' ||
        $route.path === '/employees'||
        $route.path === '/censorship'||
        $route.path === '/detailBorrowBook'
          ? 'justify-between'
          : 'justify-end',
      ]"
    >
      <div
        v-if="['/books', '/readers', '/employees'].includes(route.path)"
        class="flex items-center"
      >
        <router-link to="/" class="mr-3">
          <button class="cursor-pointer">
            <Icon
              :icon="'mdi:arrow-left-circle-outline'"
              class="w-8 h-8"
            ></Icon>
          </button>
        </router-link>
        <h3 v-if="$route.path === '/books'" class="font-bold text-xl">Quản lý sách</h3>
        <h3 v-if="$route.path === '/readers'" class="font-bold text-xl">Quản lý đọc giả</h3>
        <h3 v-if="$route.path === '/employees'" class="font-bold text-xl">Quản lý nhân viên</h3>

      </div>
      <div
        v-else-if="['/censorship', '/detailBorrowBook'].includes(route.path)"
        class="flex items-center"
      >
        <router-link to="/trackingBook" class="mr-3">
          <button class="cursor-pointer">
            <Icon
              :icon="'mdi:arrow-left-circle-outline'"
              class="w-8 h-8"
            ></Icon>
          </button>
        </router-link>

        <h3 v-if="$route.path === '/censorship'" class="font-bold text-xl">Duyệt mượn sách</h3>
        <h3 v-if="$route.path === '/detailBorrowBook'" class="font-bold text-xl">Chi tiết mượn sách</h3>
      </div>
      
      <div class="flex items-center">
        <Icon icon="mdi:chat" class="w-7 h-7 text-gray-500 mr-3"></Icon>
        <img :src="avatar" class="w-11 h-11 rounded-full object-cover" alt="" />
      </div>
    </nav>
  </header>
</template>

<script setup>
import { defineProps } from "vue";
import { Icon } from "@iconify/vue";
import avatar from "../assets/images/avatar.jpg";
import { useRoute } from "vue-router";
const route = useRoute();
const pros = defineProps({
  isOpen: { type: Boolean, default: true },
});
// const isOpen = pros.isOpen
</script>

<style>
</style>

