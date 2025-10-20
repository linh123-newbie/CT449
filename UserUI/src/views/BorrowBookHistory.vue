<template >
  <div class="bg-gray-700 min-h-screen">
    <div class="p-8">
        <router-link to="/" class="inline-block text-white">
      <div class="flex items-center">
        <Icon :icon="'mdi:arrow-left-circle'" class="w-9 h-9 mr-2"></Icon>
        <p class="text-lg font-bold">Trở lại</p>
      </div>
    </router-link>
    

    <div class="shadow-md rounded-md flex-1">
      <!-- header -->
      <table class="table-auto w-full mt-5">
        <thead class="bg-gray-400 text-left">
          <tr class="justify-between">
            <th class="px-2 py-4">Tên sách</th>
            <th class="px-2 py-4">Ngày yêu cầu</th>
            <th class="px-2 py-4">Hạn giữ sách</th>
            <th class="px-2 py-4">Ngày mượn</th>
            <th class="px-2 py-4">Hạn trả sách</th>
            <th class="px-2 py-4">Ngày trả thực tế</th>
            <th class="px-2 py-4">Trạng thái</th>
            <th class="px-2 py-4">Tiền phạt</th>
          </tr>
        </thead>
        <tbody class="bg-white text-left">
          <tr v-for="book in books" :key="book._id">
            <td class="p-2 w-1/5">{{ book.book.name }}</td>
            <td class="p-2">{{ book.request_at }}</td>
            <td class="p-2">{{ book.hold_date }}</td>
            <td class="p-2">{{ book.borrow_date }}</td>

            <td class="p-2" v-if="book.state == 'Đang mượn' || book.state == 'Đã trả'">
              {{ addDays(book.borrow_date, 12) }}
            </td>
            <td v-else></td>
            <td class="p-2">{{ book.return_date }}</td>

            <td class="p-2">
              <div
                :class="[
                  'px-2 py-1 rounded text-sm border mb-1 w-fit',
                  book.state === 'Đã trả'
                    ? 'bg-green-100 border-green-300 text-green-800'
                    : book.state === 'Quá hạn giữ' || book.state === 'Huỷ bỏ'
                    ? 'bg-gray-100 border-gray-300 text-gray-800'
                    : book.state === 'Trả sách trễ'
                    ? 'bg-red-100 border-red-300 text-red-800'
                    : book.state === 'Đang mượn'
                    ? 'bg-orange-100 border-orange-300 text-orange-800'
                    : book.state === 'Chờ duyệt'
                    ? 'bg-yellow-100 border-yellow-300 text-yellow-800'
                    : 'bg-purple-100 border-purple-300 text-purple-800',
                ]"
              >
                {{ book.state }}
              </div>
            </td>
            <td class="p-2">{{ book.fine }}</td>
          </tr>
        </tbody>
      </table>
    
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

