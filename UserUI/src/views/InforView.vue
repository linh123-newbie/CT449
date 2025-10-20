<template >
  <div class="bg-gray-700 w-screen h-screen p-5">
    <router-link to="/" class="inline-block text-white">
      <div class="flex items-center">
        <Icon :icon="'mdi:arrow-left-circle'" class="w-9 h-9 mr-2"></Icon>
        <p class="text-lg font-bold">Trở lại</p>
      </div>
    </router-link>
    <div v-if="reader" class="mt-5 ml-4">
      <div class="flex">
        <p class="text-gray-300 mr-2">Họ lót:</p>
        <p class="text-white font-bold">{{ reader.last_name }}</p>
      </div>
      <div class="flex">
        <p class="text-gray-300 mr-2">Tên:</p>
        <p class="text-white font-bold">{{ reader.first_name }}</p>
      </div>
      <div class="flex">
        <p class="text-gray-300 mr-2">Ngày sinh:</p>
        <p class="text-white font-bold">{{ reader.birth_date }}</p>
      </div>
      <div class="flex">
        <p class="text-gray-300 mr-2">Giới tính:</p>
        <p class="text-white font-bold">{{ reader.gender }}</p>
      </div>
      <div class="flex">
        <p class="text-gray-300 mr-2">Địa chỉ:</p>
        <p class="text-white font-bold">{{ reader.address }}</p>
      </div>
      <div class="flex">
        <p class="text-gray-300 mr-2">Số điện thoại:</p>
        <p class="text-white font-bold">{{ reader.phone }}</p>
      </div>
    </div>

    
  </div>
</template>

<script setup>
import { getBorrowBookByReader } from '@/services/borrow.services'
import { getReaderById } from '@/services/reader.services'
import { onMounted, ref } from 'vue'

const reader = ref({})
const books = ref([])
onMounted(async () => {
  try {
    const id = localStorage.getItem('reader_id')

    const res = await getReaderById(id)
    const resBooks = await getBorrowBookByReader(id)
    reader.value = res.data
    books.value = resBooks.data
  } catch (error) {
    console.error('❌ Lỗi gọi API:', error)
  }
})

function addDays(dateString, days) {
  const date = new Date(dateString) // parse từ string
  date.setDate(date.getDate() + days) // cộng thêm ngày
  return date.toISOString().split('T')[0] // format về yyyy-MM-dd
}
</script>

