<template>
  <div class="shadow-md rounded-md flex-1">
    <!-- header -->
    <p v-if="!employees.length">⏳ Đang tải...</p>
    <div class="bg-gray-700 flex justify-between items-center py-5 px-5">
      <div></div>
      <div class="relative w-1/4">
        <input
          type="text"
          class="bg-white py-1 px-2 rounded-sm w-full"
          v-model="searchQuery"
          placeholder="Tìm kiếm"
        />
        <button
          v-if="searchQuery"
          @click="searchQuery = ''"
          class="absolute top-1/4 right-2"
        >
          <Icon icon="mdi:close-thick" class="text-red-500"></Icon>
        </button>
      </div>
      <div class="flex">
        <button
          @click="handleDeleteEmployee(selectedIds)"
          class="text-white flex items-center bg-red-400 px-3 py-1 rounded-md mr-2 cursor-pointer"
        >
          <Icon icon="mdi:alpha-x-circle" class="mr-2 w-5 h-5"></Icon>
          <p>Xoá</p>
        </button>
        <button
          class="text-white flex items-center bg-green-600 px-3 py-1 rounded-md cursor-pointer"
          @click="showModal = true"
        >
          <Icon icon="mdi:plus-circle" class="mr-2 w-5 h-5"></Icon>
          <p>Thêm nhân viên</p>
        </button>
      </div>
    </div>
    <!-- header -->
    <table class="table-auto w-full">
      <thead class="bg-gray-300 text-left">
        <tr class="justify-between">
          <th class="px-2 py-4 flex items-center">
            <input
              type="checkbox"
              v-model="allSelected"
              name=""
              id=""
              class="w-5 h-5 mr-2 cursor-pointer"
            />
            <p>Tất cả</p>
          </th>
          <th class="px-2 py-4">Mã nhân viên</th>
          <th class="px-2 py-4">Tên</th>
          <th class="px-2 py-4">Vai trò</th>
          <th class="px-2 py-4">Địa chỉ</th>
          <th class="px-2 py-4">SĐT</th>
          <th class="px-2 py-4">Thao tác</th>
        </tr>
      </thead>
      <tbody class="bg-white text-left">
        <tr v-for="(employee) in paginatedEmployees" :key="employee._id">
          <td class="p-2">
            <input
              type="checkbox"
              :value="employee._id"
              v-model="selectedIds"
              name=""
              id=""
              class="w-4 h-4 mr-2 cursor-pointer"
            />
          </td>
          <td class="p-2">{{ employee.id }}</td>
          <td class="p-2">{{ employee.name }}</td>
          <td class="p-2">{{ employee.role }}</td>
          <td class="p-2">{{ employee.address }}</td>
          <td class="p-2">{{ employee.phone }}</td>
         

          <td class="p-2">
            <button
              class="text-yellow-500 mr-3 cursor-pointer"
              @click="editEmployee(employee)"
            >
              <Icon icon="mdi:pencil" class="w-5 h-5" />
            </button>
            <button
              @click="handleDeleteEmployee(employee._id)"
              class="text-red-700 cursor-pointer"
            >
              <Icon icon="mdi:delete" class="w-5 h-5" />
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    <!-- Footer -->
    <div class="flex justify-between items-center p-3 text-sm text-gray-600">
      <p>
        Showing {{ paginatedEmployees.length }} out of {{ filteredEmployee.length }}
      </p>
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

    <div
      v-if="showModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <!-- modal box <!-->
      <div class="bg-white rounded-lg shadow-lg w-1/2 max-w-5xl p-6"> 
        <h3 class="text-3xl font-bold mb-10">
          {{ editingEmployee ? "Cập nhập" : "Thêm nhân viên" }}
        </h3> 
         <!-- last name, first name-->
         
         <div class="flex mb-5 justify-between">
          <div class="flex flex-col mr-10 w-2/3">
            <p class="mb-1">Tên:</p>
            <input
              v-model="name"
              type="text"
              class="border border-gray-700 py-1 px-2"
            />
            <p v-if="errors.name" class="text-red-500 text-sm mt-1">
              {{ errors.name }}
            </p>
          </div>
          <div class="relative w-1/3">
            <p class="mb-1">Vai trò:</p>
            <button
              class="border-black w-full text-gray-800 border px-2 py-1 cursor-pointer flex items-center justify-between"
              @click="showRole = !showRole"
            >
              <p>
                {{ selectedRole ? selectedRole : "Chọn giới tính" }}
              </p>
              <Icon
                :icon="
                  showRole
                    ? 'mdi:arrow-up-drop-circle-outline'
                    : 'mdi:arrow-down-drop-circle-outline'
                "
                class="w-6 h-6"
              ></Icon>
            </button>

            <div
              v-show="showRole"
              class="absolute w-full cursor-pointer max-h-40 overflow-y-auto"
            >
              <div
                v-for="option in roleList"
                :key="option"
                @click="selectRole(option)"
                class="bg-white px-3 py-2 border border-gray-300 hover:bg-gray-100"
              >
                <p>{{ option }}</p>
              </div>
            </div>
            <p
              v-if="errors.selectedRole"
              class="text-red-500 text-sm mt-1"
            >
              {{ errors.selectedRole }}
            </p>
          </div>
        </div>       
        <!--address, phone number -->
         <div class="flex mb-5 justify-between">
          <div class="flex flex-col mr-10 w-2/3">
            <p class="mb-1">Địa chỉ:</p>

            <input
              v-model="address"
              type="text"
              class="border border-gray-700 py-1 px-2"
            /> 
            <p v-if="errors.address" class="text-red-500 text-sm mt-1">
              {{ errors.address }}
            </p>
           </div>
          <div class="flex flex-col w-1/3">
            <p class="mb-1">SĐT:</p>
            <input
              v-model="phone"
              type="text"
              class="border border-gray-700 py-1 px-2"
            />
            <p v-if="errors.phone" class="text-red-500 text-sm mt-1">
              {{ errors.phone }}
            </p>
          </div>
        </div>

         <div v-if="!editingEmployee" class="flex mb-5 justify-between">
          <div class="flex flex-col mr-10 w-2/3">
            <p class="mb-1">Mật khẩu:</p>

            <input
              v-model="password"
              type="text"
              class="border border-gray-700 py-1 px-2"
            /> 
            <p v-if="errors.password" class="text-red-500 text-sm mt-1">
              {{ errors.password }}
            </p>
           </div>
          
        </div>

        <div class="flex justify-end">
          <button
            @click="handleUpdateAndCreateEmployee()"
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mr-5"
          >
            {{ editingEmployee ? "Cập nhập" : "Thêm nhân viên" }}
          </button>
          <button
            @click="
              showModal = false; 
               // errors = [];
              clearData();
            "
            class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            Đóng
          </button>
        </div> 
      </div> 
    </div>
  </div>
</template>

<script setup>
// import "@vuepic/vue-datepicker/dist/main.css";
import VueDatepicker from "@vuepic/vue-datepicker";
import "@vuepic/vue-datepicker/dist/main.css";
import { Icon } from "@iconify/vue";
import { ref, computed, onMounted, watch, nextTick } from "vue";
import {
  getEmployees,
  createEmployee,
  deleteEmployee,
  updateEmployee,
  // updateBook,
} from "../services/employee.services";


const employees = ref([]);
const roleList = ["Nhân viên", "Quản lý", "Admin"];

// get readers API
onMounted(async () => {
  try {
    const res = await getEmployees();
    employees.value = res.data;
  } catch (err) {
    console.error("❌ Lỗi gọi API:", err);
  }
});

async function handleDeleteEmployee(id) {
  try {
    if (Array.isArray(id)) {
      for (var item of id) {
        await deleteEmployee(item);
      }
    } else {
      await deleteEmployee(id);
    }
    alert("Xoá nhân viên thành công")
    const res = await getEmployees();
    employees.value = res.data;
  } catch (error) {
    console.error("❌ Lỗi gọi API:", error);
  }
}

async function handleUpdateAndCreateEmployee() {
  validateForm();
    if (Object.keys(errors.value).length > 0) return;
    try {
      const data = {
        "name" :name.value,
        "role" :selectedRole.value,
        "address": address.value?address.value:"",
        "phone": phone.value,
        "password": password.value
      }
      const dataEditing = {
        "name" :name.value,
        "role" :selectedRole.value,
        "address": address.value?address.value:"",
        "phone": phone.value,
      }

      if (editingEmployee.value) {
        await updateEmployee(dataEditing, editingEmployee.value._id);
        editingEmployee.value = null;
      } else {
        await createEmployee(data);
      }

      if (Object.keys(errors.value).length === 0) {
        showModal.value = false;
        await nextTick()
        alert(`Lưu thành công`);
      }
      const res = await getEmployees();
      employees.value = res.data;
      clearData();
    } catch (error) {
      console.error("❌ Lỗi gọi API:", error);
    }
}



const currentPage = ref(1);
const perPage = 5;
const totalPages = computed(() =>
  Math.ceil(filteredEmployee.value.length / perPage)
);
const paginatedEmployees = computed(() => {
  const start = (currentPage.value - 1) * perPage;
  return filteredEmployee.value.slice(start, start + perPage);
});

function nextPage() {
  if (currentPage.value < totalPages.value) currentPage.value++;
}
function prevPage() {
  if (currentPage.value > 1) currentPage.value--;
}

// select all checkbox
const selectedIds = ref([]);
const allSelected = computed({
  get() {
    return (
      employees.value.length > 0 &&
      employees.value.every((employee) => selectedIds.value.includes(employee._id))
    );
  },
  set(value) {
    if (value) {
      selectedIds.value = employees.value.map((employee) => employee._id);
    } else {
      selectedIds.value = selectedIds.value.filter(
        (id) => !employees.value.map((b) => b._id).includes(id)
      );
    }
  },
});
const showModal = ref(false);
const showRole = ref(false);
const editingEmployee = ref(null);
const searchQuery = ref("");
watch(searchQuery, () => {
  currentPage.value = 1;
});


function selectRole(option) {
  selectedRole.value = option;
  showRole.value = false;
}


const name = ref("");
const address = ref("");
const phone = ref("");
const password = ref("");
const selectedRole = ref(null);
const errors = ref([]);

function validateForm() {
  errors.value = {};
  
  
  const phoneRegex = /^(?:\+84|0)(?:3[2-9]|5[2689]|7[0|6-9]|8[1-9]|9[0-9])[0-9]{7}$/
  if (!name.value) {
    errors.value.name = "Tên không được để trống";
  }else if(name.value.length<2||name.value.length>100){
    errors.value.name = "Tên quá ngắn hoặc quá dài";
  }
  if (!password.value) {
    errors.value.password = "Mật khẩu không được để trống";
  }else if(password.value.length<4||password.value.length>100){
    errors.value.password = "Mật khẩu quá ngắn hoặc quá dài";
  }

  if (!selectedRole.value) {
    errors.value.selectedRole = "Chưa chọn vai trò";
  }
  if (!phone.value) {
    errors.value.phone = "SĐT không được để trống";
  }else if(!phoneRegex.test(phone.value)){
    errors.value.phone = "SĐT không hợp lệ";
  }
  if (!address.value) {
    errors.value.address = "Địa chỉ không được để trống";
  }else if(address.value.length<2||address.value.length>300){
    errors.value.address = "Địa chỉ quá ngắn hoặc quá dài";
  }
 
}

function clearData() {
  if (editingEmployee.value) {
    editingEmployee.value = null;
  }
  name.value = "";
  selectedRole.value = null;
  address.value = "";
  phone.value = "";
  password.value = "";
  errors.value = {};
  
}

function editEmployee(employee) {
  editingEmployee.value = employee;
  name.value = employee.name;
  phone.value = employee.phone;
  selectedRole.value = employee.role;
  address.value = employee.address;

  showModal.value = true;
}

function stringToSlug(str) {
  // remove accents
  var from =
      "àáãảạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệđùúủũụưừứửữựòóỏõọôồốổỗộơờớởỡợìíỉĩịäëïîöüûñçýỳỹỵỷ",
    to =
      "aaaaaaaaaaaaaaaaaeeeeeeeeeeeduuuuuuuuuuuoooooooooooooooooiiiiiaeiiouuncyyyyy";
  for (var i = 0, l = from.length; i < l; i++) {
    str = str.replace(RegExp(from[i], "gi"), to[i]);
  }

  str = str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\-]/g, "-")
    .replace(/-+/g, "-");

  return str;
}

const filteredEmployee = computed(() => {
  if (!Array.isArray(employees.value)) return [];
  if (!searchQuery.value) return employees.value;
  const query = searchQuery.value.toLowerCase();
  return employees.value.filter((employee) => {
    const result = stringToSlug(employee.name);
    return result.toLowerCase().includes(stringToSlug(query));
  });
});

function formatId(index) {
  const start = (currentPage.value - 1) * perPage;
  return "R" + (start + index + 1).toString().padStart(3, "0");
}
</script>

