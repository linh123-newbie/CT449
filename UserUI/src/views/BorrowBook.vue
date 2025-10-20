<template>
  <div v-if="borrowInfor" class="bg-gray-700 min-h-screen">
    <div class="pt-11 pl-11 pb-11 pr-20 text-white">
      <router-link to="/">
        <div class="flex items-center">
          <Icon :icon="'mdi:arrow-left-circle'" class="text-white w-9 h-9 mr-2"></Icon>
          <p class="text-lg font-bold">Mượn sách</p>
        </div>
      </router-link>
      <div>
        <div class="mt-10 flex">
          <div class="mr-20">
            <p class="font-bold mb-1 text-lg">Thông tin cá nhân</p>
            <div class="flex">
              <p class="mr-2 text-gray-200">Họ tên:</p>
              <p class="font-semibold">
                {{ borrowInfor.reader.name }}
              </p>
            </div>
            <div class="flex">
              <p class="mr-2 text-gray-200">Số điện thoại:</p>
              <p class="font-semibold">
                {{ borrowInfor.reader.phone }}
              </p>
            </div>
          </div>
          <div>
            <p class="font-bold mb-1 text-lg">Quy định nhà sách</p>
            <div class="flex">
              <p class="mr-2 text-gray-200">Trả sách trễ hạn:</p>
              <p class="font-semibold">Tiền phạt = Số ngày trễ x 1/4 giá sách</p>
            </div>
            <div class="flex">
              <p class="mr-2 text-gray-200">Mất sách:</p>
              <p class="font-semibold">Tiền phạt = Giá sách x 2</p>
            </div>
            <div class="flex">
              <p class="mr-2 text-gray-200">Rách, dơ, hư sách:</p>
              <p class="font-semibold">Tiền phạt = Tuỳ mức độ tình trạng sách</p>
            </div>
            <div class="flex">
              <p class="mr-2 text-gray-200">Sách nguyên vẹn:</p>
              <p class="font-semibold">Không phạt</p>
            </div>
          </div>
        </div>
        <div class="w-full h-[1px] bg-gray-500 my-10 mt-5 mb-5"></div>
        <div>
          <p class="font-bold mb-3 text-lg">Sách mượn</p>
          <div class="flex">
            <img :src="borrowInfor.book.image" class="h-full w-50 object-cover mb-1 mr-5" />
            <div class="flex flex-col">
              <p class="text-2xl font-bold mb-5">{{ borrowInfor.book.name }}</p>
              <div class="flex">
                <p class="mr-2 text-gray-200">NXB:</p>
                <p class="font-semibold">
                  {{ borrowInfor.book.publisher }}
                </p>
              </div>
              <div class="flex">
                <p class="mr-2 text-gray-200">Tác giả:</p>
                <div v-for="author in borrowInfor.book.author" :key="author._id">
                  <p class="font-semibold">
                    {{ author }}
                  </p>
                </div>
              </div>
              <div class="flex">
                <p class="mr-2 text-gray-200">Giá sách:</p>
                <p class="font-semibold">{{ borrowInfor.book.price }}</p>
              </div>
             
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="h-40">
      
    </div>
    <div
      class="fixed bottom-0 left-0 w-full bg-gray-100 shadow-[0_-2px_10px_rgba(0,0,0,0.1)] flex justify-between items-center px-6 py-2 z-50"
    >
      <div>
        <div class="flex">
          <p class="mr-2">Mã sách:</p>
          <p class="font-semibold">
            {{ borrowInfor.book.id }}
          </p>
        </div>
        <div class="flex">
          <p class="mr-2">Số lượng:</p>
          <p class="font-semibold">1</p>
        </div>
      </div>
      <!-- @click="handleCheckout" -->
      <button @click="borrowBook"
        class="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg text-lg cursor-pointer"
      >
        Mượn sách
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useRoute } from 'vue-router'
import { createBorrowBook, getBorrowBookUser } from '@/services/borrow.services'
import { onMounted, ref } from 'vue'
const router = useRouter()

const borrowInfor = ref(null)

const route = useRoute()
onMounted(async () => {
  try {
    const userID = localStorage.getItem('user_id')
    const res = await getBorrowBookUser(userID, route.query.id)
    borrowInfor.value = res.data
    console.log(borrowInfor.value)
  } catch (error) {
    console.error('❌ Lỗi gọi API:', error)
  }
})
console.log(route.query.id)

async function borrowBook() {
  if (localStorage.getItem('user_id')) {
      const today = new Date().toISOString().split('T')[0]
      const data = {
        reader_id: localStorage.getItem('reader_id'),
        borrow_date: null,
        return_date: null,
        book_id: route.query.id,
        state: 'Chờ duyệt',
        fine: null,
        employee_id: null,
        request_at: today,
        hold_date: null,
      }

      const resUser = await createBorrowBook(data)
      if (resUser.status == 201) {
        router.push({
          path: '/borrowBookResult',
        })
      }
    
  } else {
    alert('Xin hãy đăng nhập')
  }
}
</script>

<style>
</style>