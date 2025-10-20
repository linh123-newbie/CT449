<template>
  <div>
    <!-- crud -->
    <div class="flex">
      <!-- crud item -->
      <router-link to ="/censorship"
        class="flex justify-start items-center px-8 py-5 bg-white shadow-lg rounded-md cursor-pointer mr-5 hover:bg-gray-700 hover:text-white"
      >
        <div class="mr-8 p-3 bg-red-100 rounded-full">
          <Icon
            class="text-red-500 w-8 h-8"
            icon="mdi:bell-alert-outline"
          ></Icon>
        </div>
        <div class="flex-col">
          <p class="mb-1 text-xl">Duyệt mượn sách</p>
          <h3 class="font-bold text-5xl">{{ data.censorBook }}</h3>
        </div>
      </router-link>
      <!-- crud item -->
      <router-link to ="/acceptBorrowBook"
        class="flex justify-start items-center px-8 py-5 bg-white shadow-lg rounded-md cursor-pointer mr-5 hover:bg-gray-700 hover:text-white"
      >
        <div class="mr-8 p-3 bg-yellow-100 rounded-full">
          <Icon
            class="text-yellow-500 w-8 h-8"
            icon="mdi:book-multiple"
          ></Icon>
        </div>
        <div class="flex-col">
          <p class="mb-1 text-xl">Duyệt trả sách</p>
          <h3 class="font-bold text-5xl">{{ data.acceptBorrowBook }}</h3>
        </div>
      </router-link>
      <!-- crud item -->
      <router-link to ="/detailBorrowBook"
        class="flex justify-start items-center px-8 py-5 bg-white shadow-lg rounded-md cursor-pointer mr-5 hover:bg-gray-700 hover:text-white"
      >
        <div class="mr-8 p-3 bg-green-100 rounded-full">
          <Icon
            class="text-green-500 w-8 h-8"
            icon="mdi:note-check-outline"
          ></Icon>
        </div>
        <div class="flex-col">
          <p class="mb-1 text-xl">Chi tiết mượn sách</p>
          <h3 class="font-bold text-5xl">{{ data.borrowBook }}</h3>
        </div>
      </router-link>
    
     
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { getTotalLength } from "../services/borrow_book.services";

const data = ref({})

onMounted(async()=>{
  try {
    const res = await getTotalLength()
    data.value = res.data

  } catch (error) {
    console.error("❌ Lỗi gọi API:", err);
  }
})
</script>
