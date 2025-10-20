<template>
  <div class="shadow-md rounded-md flex-1">
    <!-- header -->
    <p v-if="!readers.length">⏳ Đang tải...</p>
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
          @click="handleDeleteReader(selectedIds)"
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
          <p>Thêm đọc giả</p>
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
          <!-- <th class="px-2 py-4">Mã đọc giả</th> -->
          <th class="px-2 py-4">Mã đọc giả</th>
          <th class="px-2 py-4">Họ lót</th>
          <th class="px-2 py-4">Tên</th>
          <th class="px-2 py-4">Ngày sinh</th>
          <th class="px-2 py-4">Giới tính</th>
          <th class="px-2 py-4">Địa chỉ</th>
          <th class="px-2 py-4">SĐT</th>
          <th class="px-2 py-4">Thao tác</th>
        </tr>
      </thead>
      <tbody class="bg-white text-left">
        <tr v-for="(reader) in paginatedReaders" :key="reader._id">
          <td class="p-2">
            <input
              type="checkbox"
              :value="reader._id"
              v-model="selectedIds"
              name=""
              id=""
              class="w-4 h-4 mr-2 cursor-pointer"
            />
          </td>
          <!-- <td class="p-2">{{ formatId(index) }}</td> -->
          <td class="p-2">{{ reader.id }}</td>
          <td class="p-2">{{ reader.last_name }}</td>
          <td class="p-2">{{ reader.first_name }}</td>
          <td class="p-2">{{ reader.birth_date }}</td>
          <td class="p-2">{{ reader.gender }}</td>
          <td class="p-2">{{ reader.address }}</td>
          <td class="p-2">{{ reader.phone }}</td>

          <td class="p-2">
            <button
              class="text-yellow-500 mr-3 cursor-pointer"
              @click="editReader(reader)"
            >
              <Icon icon="mdi:pencil" class="w-5 h-5" />
            </button>
            <button
              @click="handleDeleteReader(reader._id)"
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
        Showing {{ paginatedReaders.length }} out of {{ filteredReader.length }}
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
      <!-- modal box -->
      <div class="bg-white rounded-lg shadow-lg w-1/2 max-w-5xl p-6">
        <h3 class="text-3xl font-bold mb-10">
          {{ editingReader ? "Cập nhập" : "Thêm đọc giả" }}
        </h3>
        <!-- last name, first name-->
        <div class="flex mb-5 justify-between">
          <div class="flex flex-col mr-10 w-2/3">
            <p class="mb-1">Họ lót:</p>
            <input
              v-model="lastName"
              type="text"
              class="border border-gray-700 py-1 px-2"
            />
            <p v-if="errors.lastName" class="text-red-500 text-sm mt-1">
              {{ errors.lastName }}
            </p>
          </div>
          <div class="flex flex-col w-1/3">
            <p class="mb-1">Tên:</p>
            <input
              v-model="firstName"
              type="text"
              class="border border-gray-700 py-1 px-2"
            />
            <p v-if="errors.firstName" class="text-red-500 text-sm mt-1">
              {{ errors.firstName }}
            </p>
          </div>
        </div>
        <!-- birth date, gender -->
        <div class="flex mb-5 justify-between">
          <div class="flex flex-col w-2/3 mr-10">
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
          <div class="relative w-1/3">
            <p class="mb-1">Giới tính:</p>
            <button
              class="border-black w-full text-gray-800 border px-2 py-1 cursor-pointer flex items-center justify-between"
              @click="showGender = !showGender"
            >
              <p>
                {{ selectedGender ? selectedGender : "Chọn giới tính" }}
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

            <p v-if="errors.selectedGender" class="text-red-500 text-sm mt-1">
              {{ errors.selectedGender }}
            </p>

            <div
              v-show="showGender"
              class="absolute w-full cursor-pointer max-h-40 overflow-y-auto"
            >
              <div
                v-for="option in genderList"
                :key="option"
                @click="selectGender(option)"
                class="bg-white px-3 py-2 border border-gray-300 hover:bg-gray-100"
              >
                <p>{{ option }}</p>
              </div>
            </div>
            <p
              v-if="errors.selectedPublisher"
              class="text-red-500 text-sm mt-1"
            >
              {{ errors.selectedGender }}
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
            <!-- <p v-if="errors.address" class="text-red-500 text-sm mt-1">
              {{ errors.address }}
            </p> -->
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

        <div v-if="!editingReader" class="flex mb-5 justify-between">
          <div class="flex flex-col mr-10 w-2/3">
            <p class="mb-1">Tên đăng nhập:</p>

            <input
              v-model="username"
              type="text"
              class="border border-gray-700 py-1 px-2"
            />
            <p v-if="errors.username" class="text-red-500 text-sm mt-1">
              {{ errors.username }}
            </p>
          </div>
          <div class="flex flex-col w-1/3">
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
            @click="handleUpdateAndCreateReader()"
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mr-5"
          >
            {{ editingReader ? "Cập nhập" : "Thêm đọc giả" }}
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
  getReaders,
  createReader,
  deleteReader,
  updateReader,
  // updateBook,
} from "../services/reader.services";
// import { getKinds } from "../services/kind.services";
// import { getPublishers } from "../services/publisher.services";

const readers = ref([]);
const pickedDate = ref(null);
const genderList = ["Nam", "Nữ"];

// get books API
onMounted(async () => {
  try {
    const res = await getReaders();
    // const resKinds = await getKinds();
    // const resPublishers = await getPublishers();

    readers.value = res.data;
    // kindOfBook.value = resKinds.data;
    // publisherList.value = resPublishers.data;
  } catch (err) {
    console.error("❌ Lỗi gọi API:", err);
  }
});

async function handleDeleteReader(id) {
  try {
    if (Array.isArray(id)) {
      for (var item of id) {
        await deleteReader(item);
      }
    } else {
      await deleteReader(id);
    }
    alert("Xoá thành công")
    const res = await getReaders();
    readers.value = res.data;
  } catch (error) {
    console.error("❌ Lỗi gọi API:", error);
  }
}

async function handleUpdateAndCreateReader() {
  validateForm();
    if (Object.keys(errors.value).length > 0) return;
    try {
      const editData = {
        "last_name" :lastName.value,
        "first_name" :firstName.value,
        "birth_date" :pickedDate.value.getFullYear()+"-"+pickedDate.value.getMonth()+"-"+pickedDate.value.getDate(),
        "gender" :selectedGender.value,
        "address": address.value?address.value:"",
        "phone": phone.value,
      }
      const data = {
        "last_name" :lastName.value,
        "first_name" :firstName.value,
        "birth_date" :pickedDate.value.getFullYear()+"-"+pickedDate.value.getMonth()+"-"+pickedDate.value.getDate(),
        "gender" :selectedGender.value,
        "address": address.value?address.value:"",
        "phone": phone.value,
        "username": username.value,
        "password": password.value
      }

      if (editingReader.value) {
        await updateReader(editData, editingReader.value._id);
        editingReader.value = null;
      } else {
        await createReader(data);
      }

      if (Object.keys(errors.value).length === 0) {
        showModal.value = false;
        await nextTick()
        alert(`Lưu thành công`);
      }
      const res = await getReaders();
      readers.value = res.data;
      clearData();
    } catch (error) {
      if(error.response){
        if(error.response.status==400){
          alert("Tên đăng nhập đã tồn tại")
        }
      }
      // console.error("❌ Lỗi gọi API:", error);
    }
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

const currentPage = ref(1);
const perPage = 5;
const totalPages = computed(() =>
  Math.ceil(filteredReader.value.length / perPage)
);
const paginatedReaders = computed(() => {
  const start = (currentPage.value - 1) * perPage;
  return filteredReader.value.slice(start, start + perPage);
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
      readers.value.length > 0 &&
      readers.value.every((reader) => selectedIds.value.includes(reader._id))
    );
  },
  set(value) {
    if (value) {
      selectedIds.value = readers.value.map((reader) => reader._id);
    } else {
      selectedIds.value = selectedIds.value.filter(
        (id) => !readers.value.map((b) => b._id).includes(id)
      );
    }
  },
});
const showModal = ref(false);
// const showKindOfBook = ref(false);
const showGender = ref(false);
const editingReader = ref(null);
const searchQuery = ref("");
watch(searchQuery, () => {
  currentPage.value = 1;
});


function selectGender(option) {
  selectedGender.value = option;
  showGender.value = false;
}



const lastName = ref("");
const firstName = ref("");
const address = ref("");
const phone = ref("");
const username = ref("");
const password = ref("");
const selectedGender = ref(null);
const errors = ref([]);

function validateForm() {
  errors.value = {};
  
  
  const phoneRegex = /^(?:\+84|0)(?:3[2-9]|5[2689]|7[0|6-9]|8[1-9]|9[0-9])[0-9]{7}$/
  if (!lastName.value) {
    errors.value.lastName = "Họ lót không được để trống";
  }else if(lastName.value.length<2||lastName.value.length>100){
    errors.value.lastName = "Họ lót quá ngắn hoặc quá dài";
  }
  if (!firstName.value) {
    errors.value.firstName = "Tên không được để trống";
  }else if(firstName.value.length<2||firstName.value.length>100){
    errors.value.firstName = "Tên quá ngắn hoặc quá dài";
  }
  if (!username.value) {
    errors.value.username = "Tên đăng nhập không được để trống";
  }else if(username.value.length<4||username.value.length>100){
    errors.value.username = "Tên đăng nhập quá ngắn hoặc quá dài";
  }
  if (!password.value) {
    errors.value.password = "Mật khẩu không được để trống";
  }else if(password.value.length<4||password.value.length>100){
    errors.value.password = "Mật khẩu quá ngắn hoặc quá dài";
  }
  if (!pickedDate.value) {
    errors.value.pickedDate = "Chưa chọn ngày sinh";
  } else if (calculateAge(pickedDate.value)<0) {
    errors.value.pickedDate = "Ngày sinh phải nhỏ hơn ngày hiện tại";
  } else if (calculateAge(pickedDate.value)<16) {
    errors.value.pickedDate = "Đọc giả phải từ 16 tuổi trở lên";
  }
  if (!selectedGender.value) {
    errors.value.selectedGender = "Chưa chọn giới tính";
  }
  if (!phone.value) {
    errors.value.phone = "SĐT không được để trống";
  }else if(!phoneRegex.test(phone.value)){
    errors.value.phone = "SĐT không hợp lệ";
  }
 
}

function clearData() {
  if (editingReader.value) {
    editingReader.value = false;
  }
  lastName.value = "";
  firstName.value = "";
  pickedDate.value = null;
  selectedGender.value = null;
  address.value = "";
  phone.value = "";
  showGender.value = false;
  errors.value = {};
  
}

function editReader(reader) {
  editingReader.value = reader;
  lastName.value = reader.last_name;
  firstName.value = reader.first_name;
  phone.value = reader.phone;
  selectedGender.value = reader.gender;
  address.value = reader.address;
  pickedDate.value = new Date(reader.birth_date);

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

const filteredReader = computed(() => {
  if (!Array.isArray(readers.value)) return [];
  if (!searchQuery.value) return readers.value;
  const query = searchQuery.value.toLowerCase();
  return readers.value.filter((reader) => {
    const result = stringToSlug(reader.last_name + " " + reader.first_name);
    return result.toLowerCase().includes(stringToSlug(query));
  });
});

function formatId(index) {
  const start = (currentPage.value - 1) * perPage;
  return "R" + (start + index + 1).toString().padStart(3, "0");
}
</script>

