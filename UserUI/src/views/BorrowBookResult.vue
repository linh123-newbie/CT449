<template>
  <div class="bg-gray-700 h-screen flex flex-col justify-center items-center text-white">
    <!-- Nút quay lại -->
    <router-link
      to="/"
      class="absolute top-6 left-6 flex items-center hover:text-blue-300 transition"
    >
      <Icon icon="mdi:arrow-left-circle" class="w-8 h-8 mr-2" />
      <p class="text-lg font-semibold">Trang chủ</p>
    </router-link>

    <!-- Nội dung chính căn giữa -->
    <div class="flex flex-col items-center text-center">
      <div class="p-4 bg-green-500 rounded-full mb-7">
        <Icon icon="mdi:check" class="w-20 h-20 text-white" />
      </div>
      <p class="text-2xl font-bold mb-1">Mượn sách thành công!</p>
      <p>Đang chờ duyệt</p>
      <router-link to="/borrowBookHistory">
        <div class="mt-10 px-3 py-2 bg-yellow-700 font-bold cursor-pointer rounded-lg text-lg">
        Xem lịch sử mượn sách
      </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { Icon } from "@iconify/vue";
</script>
