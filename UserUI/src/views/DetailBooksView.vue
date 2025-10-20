<template>
  <div class="bg-gray-700 min-h-screen w-screen">
    <div class="pt-11 pl-11 pb-11 pr-20 text-white">
      <div v-if="detailBook">
        <router-link to="/">
          <div class="flex items-center">
            <Icon :icon="'mdi:arrow-left-circle'" class="text-white w-9 h-9 mr-2"></Icon>
            <p class="text-lg font-bold">Trở lại</p>
          </div>
        </router-link>

        <!-- Thông tin sách -->
        <div class="mt-8 flex items-start">
          <img :src="detailBook.image" alt="Book Cover" class="w-86 h-[500px] object-cover mr-12" />
          <div class="flex flex-col">
            <h2 class="text-4xl font-bold mb-10">{{ detailBook.name }}</h2>
            <div class="flex items-start">
              <div class="flex flex-col items-start justify-center mr-15">
                <p class="mb-2 text-lg text-gray-300">Tác giả</p>
                <p
                  v-for="(author, index) in detailBook?.author || []"
                  :key="index"
                  class="text-lg font-semibold mb-1"
                >
                  {{ author }}
                </p>
              </div>

              <div class="flex flex-col items-start justify-center mr-15">
                <p class="mb-2 text-lg text-gray-300">Thể loại</p>
                <p
                  v-for="(kind, index) in detailBook.kind"
                  :key="index"
                  :class="[]"
                  class="font-semibold mb-1"
                >
                  {{ kind.name }}
                </p>
              </div>

              <div class="flex flex-col items-start justify-center mr-15 w-50">
                <p class="mb-2 text-lg text-gray-300">Nhà xuất bản</p>
                <p class="font-semibold mb-1">
                  {{ detailBook.publisher?.name }}
                </p>
              </div>
              <div class="flex flex-col items-start justify-center mr-15">
                <p class="mb-2 text-lg text-gray-300">Phát hành</p>
                <p class="font-semibold mb-1">
                  {{ detailBook.publish_year }}
                </p>
              </div>
            </div>

            <div class="w-full h-[1px] bg-gray-500 my-10"></div>
            <div class="mb-3 flex items-center">
              <p class="text-gray-300 mr-2 text-lg">Số lượng kho:</p>
              <p class="font-semibold">{{ detailBook.available_books }}</p>
            </div>

              <!-- <div class="flex" @click="borrowBook(detailBook.available_books)"> -->
                <div>
                  <button @click="checkBook(detailBook)"
                  class="flex items-center bg-blue-500 px-8 py-3 rounded-full cursor-pointer hover:bg-blue-600 mr-6"
                >
                  <Icon class="mr-3 w-7 h-7" :icon="'mdi:book-open-blank-variant-outline'"></Icon>
                  <p class="text-xl font-bold">Mượn sách</p>
                </button>
                </div>
          </div>
        </div>
      </div>

      <div class="mt-15">
        <!-- items -->
        <div v-if="relatedBooks">
          <div class="mb-6">
            <h1 class="cursor-pointer peer font-bold text-2xl mr-3">Sách liên quan</h1>
          </div>
          <div class="relative">
            <swiper
              :slides-per-view="5"
              :slides-per-group="1"
              :modules="[Navigation]"
              :space-between="25"
              :navigation="{ prevEl: '#prevBtn', nextEl: '#nextBtn' }"
              :loop-fill-group-with-blank="true"
              :loop="relatedBooks.length >= 5"
              class="books-swiper px-5"
            >
              <swiper-slide
                v-for="book in relatedBooks"
                :key="book._id"
                class="rounded-md overflow-hidden shadow-lg text-white cursor-pointer hover:bg-gray-600 border border-gray-600"
              >
                <router-link :to="{ path: '/detailBooks', query: { id: book._id } }">
                  <!-- Book cover -->
                  <img :src="book.image" alt="Book Cover" class="w-full h-100 object-cover mb-1" />

                  <!-- Title -->
                  <div class="p-2 text-lg font-semibold text-ellipsis h-26">
                    {{ book.name }}
                  </div>
                </router-link>
              </swiper-slide>
            </swiper>

            <!-- Custom buttons -->
            <div
              id="prevBtn"
              class="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-black/70"
            >
              <Icon :icon="'mdi:chevron-left'" class="w-15 h-15"></Icon>
            </div>
            <div
              id="nextBtn"
              class="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-black/70"
            >
              <Icon :icon="'mdi:chevron-right'" class="w-15 h-15"></Icon>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { onBeforeRouteUpdate, useRoute } from 'vue-router'
import { getDetailBook, getRelatedBooks } from '../services/book.services'
import { createBorrowBook } from '../services/borrow.services'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { useRouter } from 'vue-router'

const router = useRouter()
const navbarHeight = ref(0)
const route = useRoute()
const detailBook = ref({})
const relatedBooks = ref([])

const fetchData = async (id) => {
  const res = await getDetailBook(id)
  const resRelated = await getRelatedBooks(id)
  detailBook.value = res.data
  relatedBooks.value = resRelated.data
}

onMounted(() => {
  fetchData(route.query.id)
})

// 👉 chạy khi chuyển route trong cùng component
onBeforeRouteUpdate((to) => {
  fetchData(to.query.id)
})

function checkBook(book) {
  if(!localStorage.getItem("user_id")){
    alert("Xin hãy đăng nhập")
    router.push("/login")
    return
  }
   if (book.available_books > 0) {
    router.push({
      path: '/borrowBook',
      query: { id: book._id }, 
    })
  } else {
    alert('Đã hết sách !!!')
  }
}


</script>
