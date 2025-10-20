<template>
  <div class="bg-gray-100 w-screen h-screen flex flex-col justify-between">
    <!-- <router-link to="login">

        <Icon :icon="'mdi:arrow-left-circle'" class="text-gray-700 ml-8 mt-5 w-9 h-9"></Icon>
      </router-link> -->
    <div></div>

    <div class="flex flex-col items-center justify-center">
      <img :src="logo" alt="" class="w-60 h-60 rounded-full" />
      <div class="mt-10 w-full flex flex-col items-center justify-center">
        <div
          class="bg-white shadow-md flex items-center justify-center p-2 border border-gray-500 rounded-lg w-1/4"
        >
          <Icon :icon="'mdi:account'" class="mr-2 w-6 h-6" />
          <input
            v-model="id"
            type="text"
            class="py-1 border-none outline-none focus:ring-0 w-full"
            name=""
            id=""
            placeholder="Nhập MSNV"
          />
        </div>
        <div
          class="bg-white shadow-md flex items-center justify-center p-2 border border-gray-500 rounded-lg w-1/4 mt-3"
        >
          <Icon :icon="'mdi:key-variant'" class="mr-2 w-6 h-6" />
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            class="py-1 border-none outline-none focus:ring-0 w-full"
            name=""
            id=""
            placeholder="Nhập mật khẩu"
          />
          <button @click="showPassword = !showPassword">
            <Icon
              :icon="showPassword ? 'mdi:eye' : 'mdi:eye-lock'"
              class="mr-2 w-6 h-6"
            ></Icon>
          </button>
        </div>
      </div>
      <button
        @click="login"
        class="flex items-center justify-center mt-12 bg-gray-700 p-3 w-1/4 text-white rounded-full cursor-pointer text-xl font-bold shadow-md hover:bg-gray-400 hover:text-black"
      >
        <p>Đăng nhập</p>
      </button>
    </div>
    <div></div>
  </div>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import logo from "../assets/images/logo.jpg";
import { loginEmployee } from "../services/employee.services";
import { useEmployeeStore } from "../stores/employeeStore";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const id = ref("");
const password = ref("");
const showPassword = ref(false);
const employeeStore = useEmployeeStore();

async function login() {
  try {
    if (id.value == "" || password.value == "") {
      alert("ID hoặc mật khẩu không trống");
      return;
    }

    const data = {
      id: id.value,
      password: password.value,
    };
    const res = await loginEmployee(data);
    if (res.status == 200) {
      if (res.data.role == "Admin") {
        employeeStore.setEmployee(
          res.data.name,
          res.data.address,
          res.data.phone
        );
        localStorage.setItem("employee_id", res.data._id);
        localStorage.setItem("role", res.data.role);
        id.value = ""
        password.value = ""
        router.push({
          path: "/",
        });
      } else {
        alert("Sai ID hoặc mật khẩu");
      }
    }
  } catch (error) {
    if (error.response) {
      if (error.response.status == 401 || error.response.status == 404) {
        alert("Sai ID hoặc mật khẩu");
      }
    } else {
      console.error("❌ Lỗi gọi API:", error);
    }
  }
}
</script>

