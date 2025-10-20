<template >
  <header
    ref="navbarRef"
    class="flex items-center fixed top-0 left-0 w-full bg-gray-700 px-10 py-3 text-white justify-between z-50"
  >
    <router-link to="/">
      <div class="flex items-center cursor-pointer">
        <img :src="logo" alt="" class="w-10 h-10 rounded-full mr-3" />
        <h1
          class="text-2xl font-extrabold bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 bg-clip-text text-transparent"
        >
          BookStore
        </h1>
      </div>
    </router-link>

    <div class="relative border flex items-center px-1 py-1 rounded-md mx-2 w-1/4">
      <div class="px-1">
        <Icon :icon="'mdi:magnify'"></Icon>
      </div>
      <input type="text" v-model="searchQuery" class="outline-none w-full" placeholder="Tìm kiếm" />
      <button v-if="searchQuery" @click="searchQuery = ''" class="absolute top-1/4 right-2">
        <Icon icon="mdi:close-thick" class="text-red-500"></Icon>
      </button>
    </div>
    <div>
      <div v-if="isLogin == false">
        <router-link to="/signup">
          <button
            class="bg-gray-600 mr-2 px-3 py-2 rounded-full cursor-pointer font-bold hover:bg-gray-500"
          >
            Đăng ký
          </button>
        </router-link>
        <router-link to="/login">
          <button
            class="bg-blue-500 px-3 py-2 rounded-full cursor-pointer font-bold hover:bg-blue-600"
          >
            Đăng nhập
          </button>
        </router-link>
      </div>
      <div v-else class="relative" @mouseleave="showInfo = false">
        <button
          @mouseenter="showInfo = true"
          class="p-2 border rounded-full cursor-pointer hover:bg-gray-400 bg-gray-600"
        >
          <Icon class="w-6 h-6" :icon="'mdi:account-outline'"> </Icon>
        </button>
        <div class="w-15 h-10 bg-transparent absolute top-7 right-0"></div>
        <div
          @mouseenter="showInfo = true"
          v-if="showInfo"
          class="flex flex-col absolute right-0 top-12 w-40"
        >
          <router-link to="/infor"
            ><p
              class="px-2 py-1 border border-gray-300 hover:bg-gray-400 bg-gray-600 cursor-pointer"
            >
              Thông tin cá nhân
            </p></router-link
          >
          <router-link to="/borrowBookHistory"
            ><p
              class="px-2 py-1 border border-gray-300 hover:bg-gray-400 bg-gray-600 cursor-pointer"
            >
              Lịch sử mượn sách
            </p></router-link
          >
          <p
            @click="logout"
            class="px-2 py-1 border border-gray-300 hover:bg-gray-400 bg-gray-600 cursor-pointer"
          >
            Đăng xuất
          </p>
        </div>
      </div>
    </div>
  </header>

  <div class="bg-gray-700" :style="{ marginTop: navbarRef?.offsetHeight + 'px' }">
    <swiper
      v-if="searchQuery == ''"
      :modules="[Autoplay, Navigation, Pagination]"
      :autoplay="{ delay: 4000 }"
      navigation
      pagination
      class="mySwiper"
    >
      <swiper-slide
        ><img src="../assets/images/casual1.jpg" class="h-[500px] w-full object-cover"
      /></swiper-slide>
      <swiper-slide
        ><img src="../assets/images/casual2.jpg" class="h-[500px] w-full object-cover"
      /></swiper-slide>
      <swiper-slide
        ><img src="../assets/images/casual3.png" class="h-[500px] w-full object-cover"
      /></swiper-slide>
      <swiper-slide
        ><img src="../assets/images/casual4.jpg" class="h-[500px] w-full object-cover"
      /></swiper-slide>
    </swiper>
    <div v-if="books" class="min-h-screen">
      <p
      class="pl-10 pr-10 text-white mt-6 text-2xl font-bold"
      :class="searchQuery ? 'mt-10 pt-10' : ''"
    >
      Tất cả sách
    </p>
    <div class="p-10 text-white grid grid-cols-4 gap-6">
      <div
        v-for="book in paginatedBooks"
        :key="book._id"
        class="rounded-md overflow-hidden shadow-lg border border-gray-600 text-white cursor-pointer hover:bg-gray-600"
      >
        <!-- <router-link :to="{path: '/detailBook', query: {id: book._id}}"> -->
        <router-link :to="{ path: '/detailBooks', query: { id: book._id } }">
          <!-- Book cover -->
          <img :src="book.image" alt="Book Cover" class="w-full h-100 object-cover mb-1" />

          <!-- Title -->
          <div class="p-2 text-lg font-semibold text-ellipsis h-26">
            {{ book.name }}
          </div>
        </router-link>
      </div>

      <!-- Custom buttons -->
    </div>

    <div class="flex justify-between items-center p-10 text-sm text-white">
      <p>Showing {{ paginatedBooks.length }} out of {{ filteredBook.length }}</p>
      <div class="flex gap-2">
        <button
          @click="prevPage"
          :disabled="currentPage === 1"
          class="px-2 py-1 border rounded hover:bg-gray-100 disabled:opacity-30 cursor-pointer"
        >
          Previous
        </button>
        <button
          v-for="p in totalPages"
          :key="p"
          @click="currentPage = p"
          :class="currentPage == p ? 'bg-blue-500 text-white' : ''"
          class="px-2 py-1 border rounded cursor-pointer"
        >
          {{ p }}
        </button>
        <button
          @click="nextPage"
          :disabled="currentPage == totalPages"
          class="px-2 py-1 border rounded hover:bg-gray-100 disabled:opacity-30 cursor-pointer"
        >
          Next
        </button>
      </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { onMounted, ref, computed, watch } from 'vue'
import { getBooks } from '@/services/book.services'

import logo from '../assets/images/logo.jpg'

const navbarRef = ref(null)
const isLogin = ref(false)
const showInfo = ref(false)
onMounted(() => {
  if (navbarRef.value) {
    console.log('navbarRef.value.offsetHeight', navbarRef.value.offsetHeight)
    localStorage.setItem('navbarHeight', navbarRef.value.offsetHeight)
  }
  if (localStorage.getItem('user_id')) {
    // print('isLogin.value', isLogin.value)
    isLogin.value = true
  }
  console.log('user_id', localStorage.getItem('user_id'))
})

function logout() {
  isLogin.value = false
  localStorage.removeItem('user_id')
}

const appear = ref(false)
const books = ref([])
const searchQuery = ref('')

onMounted(async () => {
  try {
    const res = await getBooks()
    books.value = res.data
  } catch (error) {
    console.error('❌ Lỗi gọi API:', error)
  }
})

watch(searchQuery, () => {
  currentPage.value = 1
})

const currentPage = ref(1)
const perPage = 12
const totalPages = computed(() => Math.ceil(filteredBook.value.length / perPage))
const paginatedBooks = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filteredBook.value.slice(start, start + perPage)
})

function nextPage() {
  if (currentPage.value < totalPages.value) currentPage.value++
}
function prevPage() {
  if (currentPage.value > 1) currentPage.value--
}

const filteredBook = computed(() => {
  if (!Array.isArray(books.value)) return []
  if (!searchQuery.value) return books.value
  const query = searchQuery.value.toLowerCase()
  return books.value.filter((book) =>
    stringToSlug(book.name).toLowerCase().includes(stringToSlug(query))
  )
})

function stringToSlug(str) {
  // remove accents
  var from = 'àáãảạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệđùúủũụưừứửữựòóỏõọôồốổỗộơờớởỡợìíỉĩịäëïîöüûñçýỳỹỵỷ',
    to = 'aaaaaaaaaaaaaaaaaeeeeeeeeeeeduuuuuuuuuuuoooooooooooooooooiiiiiaeiiouuncyyyyy'
  for (var i = 0, l = from.length; i < l; i++) {
    str = str.replace(RegExp(from[i], 'gi'), to[i])
  }

  str = str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\-]/g, '-')
    .replace(/-+/g, '-')

  return str
}
</script>

