<template>
  <div class="bg-gray-100 w-screen h-screen flex flex-col justify-between">
    <router-link to="/">
      <Icon :icon="'mdi:arrow-left-circle'" class="text-gray-700 ml-8 mt-5 w-9 h-9"></Icon>
    </router-link>

    <div class="flex flex-col items-center justify-center ">
      <div class="flex mb-5 justify-between w-2/5">
        <div class="flex flex-col mr-10 w-2/3">
          <p class="mb-1">Họ lót:</p>
          <input v-model="lastName" type="text" class="border border-gray-700 py-1 px-2 bg-white" />
          <p v-if="errors.lastName" class="text-red-500 text-sm mt-1">
            {{ errors.lastName }}
          </p>
        </div>
        <div class="flex flex-col w-1/3">
          <p class="mb-1">Tên:</p>
          <input
            v-model="firstName"
            type="text"
            class="border border-gray-700 py-1 px-2 bg-white"
          />
          <p v-if="errors.firstName" class="text-red-500 text-sm mt-1">
            {{ errors.firstName }}
          </p>
        </div>
      </div>
      <!-- birth date, gender -->
      <div class="flex mb-5 justify-between w-2/5">
        <div class="flex flex-col w-1/3 mr-10">
          <p class="mb-1">Ngày sinh:</p>
          <div class="w-fit">
            <VueDatepicker
              v-model="pickedDate"
              :format="'yyyy-MM-dd'"
              class="border border-gray-600"
            >
              <!-- <Icon icon="mdi:calendar-month" class="mr-1"></Icon> -->
            </VueDatepicker>
          </div>
          <p v-if="errors.pickedDate" class="text-red-500 text-sm mt-1">
            {{ errors.pickedDate }}
          </p>
        </div>
        <div class="relative w-2/3">
          <p class="mb-1">Giới tính:</p>
          <button
            class="border-black w-full text-gray-800 border px-2 py-1 cursor-pointer flex items-center justify-between"
            @click="showGender = !showGender"
          >
            <p>
              {{ selectedGender ? selectedGender : 'Chọn giới tính' }}
            </p>
            <Icon
              :icon="
                showGender
                  ? 'mdi:arrow-up-drop-circle-outline'
                  : 'mdi:arrow-down-drop-circle-outline'
              "
              class="w-6 h-6"
            ></Icon>
          </button>

        

          <div v-show="showGender" class="absolute w-full cursor-pointer max-h-40 overflow-y-auto">
            <div
              v-for="option in genderList"
              :key="option"
              @click="selectGender(option)"
              class="bg-white px-3 py-2 border border-gray-300 hover:bg-gray-100"
            >
              <p>{{ option }}</p>
            </div>
          </div>
          <p v-if="errors.selectedGender" class="text-red-500 text-sm mt-1">
            {{ errors.selectedGender }}
          </p>
        </div>
      </div>
      <!--address, phone number -->
      <div class="flex mb-5 justify-between w-2/5">
        <div class="flex flex-col mr-10 w-2/3">
          <p class="mb-1">Địa chỉ:</p>

          <input v-model="address" type="text" class="border border-gray-700 py-1 px-2 bg-white" />
          <!-- <p v-if="errors.address" class="text-red-500 text-sm mt-1">
              {{ errors.address }}
            </p> -->
        </div>
        <div class="flex flex-col w-1/3">
          <p class="mb-1">SĐT:</p>
          <input v-model="phone" type="text" class="border border-gray-700 py-1 px-2 bg-white" />
          <p v-if="errors.phone" class="text-red-500 text-sm mt-1">
            {{ errors.phone }}
          </p>
        </div>
      </div>

      <div class="w-2/5">
        <p>Tên đăng nhập:</p>
        <input
          v-model="username"
          type="text"
          class="p-1 border bg-white w-full mt-1"
          name=""
          id=""
        />
        <p v-if="errors.username" class="text-red-500 text-sm mt-1">
            {{ errors.username }}
          </p>
      </div>
      <div class="w-2/5 mt-3">
        <p>Mật khẩu</p>
        <div class="bg-white flex items-center justify-center border w-full mt-1">
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            class="py-1 border-none outline-none focus:ring-0 w-full p-1"
            name=""
            id=""
          />
          <button @click="showPassword = !showPassword">
            <Icon :icon="showPassword ? 'mdi:eye' : 'mdi:eye-lock'" class="mr-2 w-6 h-6"></Icon>
          </button>
        </div>
        <p v-if="errors.password" class="text-red-500 text-sm mt-1">
            {{ errors.password }}
          </p>
      </div>

      <button
        @click="login"
        class="flex items-center justify-center mt-12 bg-gray-700 p-3 w-1/4 text-white rounded-full cursor-pointer text-xl font-bold shadow-md hover:bg-gray-400 hover:text-black"
      >
        <p>Đăng ký</p>
      </button>
    </div>
    <div></div>
  </div>
</template>

<script setup>
import { Icon } from '@iconify/vue'
import logo from '../assets/images/logo.jpg'
import { createUser } from '../services/user.services'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import VueDatepicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'
import { createReader } from '@/services/reader.services'

const router = useRouter()
const username = ref('')
const password = ref('')
const showPassword = ref(false)
const pickedDate = ref(null)
const genderList = ['Nam', 'Nữ']
const showGender = ref(false)
const lastName = ref('')
const firstName = ref('')
const address = ref('')
const phone = ref('')
const selectedGender = ref(null)
const errors = ref([])

function validateForm() {
  errors.value = {}

  const phoneRegex = /^(?:\+84|0)(?:3[2-9]|5[2689]|7[0|6-9]|8[1-9]|9[0-9])[0-9]{7}$/
  if (!lastName.value) {
    errors.value.lastName = 'Họ lót không được để trống'
  } else if (lastName.value.length < 2 || lastName.value.length > 100) {
    errors.value.lastName = 'Họ lót quá ngắn hoặc quá dài'
  }
  if (!firstName.value) {
    errors.value.firstName = 'Tên không được để trống'
  } else if (firstName.value.length < 2 || firstName.value.length > 100) {
    errors.value.firstName = 'Tên quá ngắn hoặc quá dài'
  }
  if (!pickedDate.value) {
    errors.value.pickedDate = 'Chưa chọn ngày sinh'
  } else if (calculateAge(pickedDate.value) < 0) {
    errors.value.pickedDate = 'Ngày sinh phải nhỏ hơn ngày hiện tại'
  } else if (calculateAge(pickedDate.value) < 16) {
    errors.value.pickedDate = 'Đọc giả phải từ 16 tuổi trở lên'
  }
  if (!selectedGender.value) {
    errors.value.selectedGender = 'Chưa chọn giới tính'
  }
  if (!username.value) {
    errors.value.username = 'Chưa nhập tên đăng nhập'
  }
  if (!password.value) {
    errors.value.password = 'Chưa nhập mật khẩu'
  }
  if (!phone.value) {
    errors.value.phone = 'SĐT không được để trống'
  } else if (!phoneRegex.test(phone.value)) {
    errors.value.phone = 'SĐT không hợp lệ'
  }
}

function clearData() {
  lastName.value = ''
  firstName.value = ''
  pickedDate.value = null
  selectedGender.value = null
  address.value = ''
  phone.value = ''
  showGender.value = false
  errors.value = {}
}

const calculateAge = (date) => {
  const today = new Date();
  let age = today.getFullYear() - date.getFullYear();

  if (
    today.getMonth() < date.getMonth() ||
    (today.getMonth() == date.getMonth() && today.getDate() < date.getDate())
  ) {
    age--;
  }

  return age;
};

async function login() {
  try {
    validateForm()
    if (Object.keys(errors.value).length > 0) {
      return
    }

    // 1. Tạo reader trước
    const reader = {
      last_name: lastName.value,
      first_name: firstName.value,
      birth_date: pickedDate.value.toISOString().split("T")[0],
      gender: selectedGender.value,
      address: address.value ? address.value : "",
      phone: phone.value,
      username: username.value,
      password: password.value
    }

    const resReader = await createUser(reader)
    if (resReader.status === 201) {
        clearData()
        router.push({ path: "/" })
        alert("Đăng ký thành công, xin hãy đăng nhập")
      }
    
  } catch (error) {
    if (error.response) {
      if (error.response.status === 401 || error.response.status === 404) {
        alert("Sai tên đăng nhập hoặc mật khẩu")
      } else if (error.response.status === 400) {
        alert("Tên đăng nhập đã tồn tại")
      }
    } else {
      alert("Lỗi kết nối server")
    }
    console.error("❌ Lỗi gọi API:", error)
  }
}


function selectGender(option) {
  selectedGender.value = option;
  showGender.value = false;
}
</script>

