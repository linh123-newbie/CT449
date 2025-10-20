<template>
  <div>
    <!-- crud -->
    <div class="flex">
      <!-- crud item -->
      <router-link to ="/books"
        class="flex justify-start items-center px-8 py-5 bg-white shadow-lg rounded-md cursor-pointer mr-5 hover:bg-gray-700 hover:text-white"
      >
        <div class="mr-8 p-3 bg-gray-100 rounded-full">
          <Icon
            class="text-gray-500 w-8 h-8"
            icon="mdi:book-open-page-variant"
          ></Icon>
        </div>
        <div class="flex-col">
          <p class="mb-1 text-xl">Tổng số sách</p>
          <h3 class="font-bold text-5xl">{{ data.book }}</h3>
        </div>
      </router-link>
      <!-- crud item -->
      <router-link to ="/readers"
        class="flex justify-start items-center px-8 py-5 bg-white shadow-lg rounded-md cursor-pointer mr-5 hover:bg-gray-700 hover:text-white"
      >
        <div class="mr-8 p-3 bg-gray-100 rounded-full">
          <Icon
            class="text-gray-500 w-8 h-8"
            icon="mdi:account-multiple-outline"
          ></Icon>
        </div>
        <div class="flex-col">
          <p class="mb-1 text-xl">Tổng số đọc giả</p>
          <h3 class="font-bold text-5xl">{{ data.reader }}</h3>
        </div>
      </router-link>
      <!-- crud item -->
      <router-link v-if="role=='Admin'" to="/employees"
        class="flex justify-start items-center px-8 py-5 bg-white shadow-lg rounded-md cursor-pointer mr-5 hover:bg-gray-700 hover:text-white"
      >
        <div class="mr-8 p-3 bg-gray-100 rounded-full">
          <Icon
            class="text-gray-500 w-8 h-8"
            icon="mdi:face-agent"
          ></Icon>
        </div>
        <div class="flex-col" >
          <p class="mb-1 text-xl">Tổng số nhân viên</p>
          <h3 class="font-bold text-5xl">{{ data.employee }}</h3>
        </div>
      </router-link>
      <div></div>
      <div></div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { getTotalLength } from "../services/data.services";

const data = ref({})
const role = ref("");


onMounted(async()=>{
  try {
    const res = await getTotalLength()
    data.value = res.data
    role.value = localStorage.getItem("role");
    console.log(role.value)
  } catch (error) {
    console.error("❌ Lỗi gọi API:", err);
  }
})
</script>
