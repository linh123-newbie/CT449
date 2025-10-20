<template>
  <div class="shadow-md rounded-md flex-1">
    <!-- header -->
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
      <div></div>
    </div>
    <!-- header -->
    <table class="table-auto w-full">
      <thead class="bg-gray-300 text-left">
        <tr class="justify-between">
          <th class="px-2 py-4">Mã đọc giả</th>
          <th class="px-2 py-4">Mã sách</th>
          <th class="px-2 py-4">Ngày yêu cầu</th>
          <th class="px-2 py-4">Ngày mượn</th>
          <th class="px-2 py-4">Hạn trả sách</th>
          <th class="px-2 py-4">Trạng thái</th>
          <th class="px-2 py-4">Thao tác</th>
        </tr>
      </thead>
      <tbody class="bg-white text-left">
        <tr
          v-for="accepBorrow in paginatedAcceptBorrows"
          :key="accepBorrow._id"
        >
          <td class="p-2">
            <!-- {{ accepBorrow.reader.last_name }}
            {{ accepBorrow.reader.first_name }} -->
             {{ accepBorrow.reader.id }}
          </td>
          <!-- <td class="p-2 w-1/4">{{ accepBorrow.book.name }}</td> -->
          <td class="p-2">{{ accepBorrow.book.id }}</td>
          <td class="p-2">{{ accepBorrow.request_at }}</td>
          <td class="p-2">{{ accepBorrow.borrow_date }}</td>
          <td class="p-2 text-red-800 font-bold">
            {{ addDate(accepBorrow.borrow_date) }}
          </td>
          <td class="p-2">
            <div
              class="px-2 py-1 rounded text-sm border mb-1 w-fit bg-green-100 border-green-300 text-green-800"
            >
              {{ accepBorrow.state }}
            </div>
          </td>

          <td class="p-2">
            <!-- @click="updateCensorState(censor, action = 'Huỷ bỏ')" -->
            <button class="cursor-pointer" @click="removeBorrow(accepBorrow)">
              <Icon :icon="'mdi:delete'" class="w-8 h-8 text-orange-800"></Icon>
            </button>
            <!-- @click="updateCensorState(censor)" -->
            <button
              @click="showModal = true; selectAcceptBorrow = accepBorrow"
              class="text-green-500 ml-3 cursor-pointer"
            >
              <Icon :icon="'mdi:check-circle'" class="w-8 h-8" />
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    <!-- Footer -->
    <div class="flex justify-between items-center p-3 text-sm text-gray-600">
      <p>
        Showing {{ paginatedAcceptBorrows.length }} out of
        {{ filteredAcceptBorrow.length }}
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
      <div class="bg-white rounded-lg shadow-lg w-1/2 max-w-5xl p-6">
        <p class="text-3xl font-bold mb-10">Trạng thái sách</p>
        <div class="relative w-1/3" @click="showBookState = !showBookState">
          <button
            class="border-black w-full text-gray-800 border px-2 py-1 cursor-pointer flex items-center justify-between"
          >
            <p>
              {{ selectedBookState ? selectedBookState : "Chọn trạng thái sách" }}
            </p>
            <Icon
              :icon="
                showBookState
                  ? 'mdi:arrow-up-drop-circle-outline'
                  : 'mdi:arrow-down-drop-circle-outline'
              "
              class="w-6 h-6"
            ></Icon>
          </button>
          <p v-if="errors.bookState" class="text-red-500 text-sm mt-1">
              {{ errors.bookState }}
            </p>
          <div
            v-show="showBookState"
            class="absolute w-full cursor-pointer max-h-40 overflow-y-auto"
          >
            <!-- @click="selectRole(option)" -->
            <div
              v-for="option in bookState"
              :key="option"
              @click="selectedBookState = option"
              class="bg-white px-3 py-2 border border-gray-300 hover:bg-gray-100"
            >
              <p>{{ option }}</p>
            </div>
          </div>
        </div>
        <div
          v-if="selectedBookState && selectedBookState == 'Hư hỏng'"
          class="flex items-center mt-5"
        >
          <p class="mr-5">Nhập tiền phạt:</p>
          <input
            v-model="setFine"
            type="number"
            placeholder="Tiền phạt"
            class="border py-1 px-2"
          />
          
        </div>
        <div class="flex justify-end">
          <button
            @click="
              
              updateAcceptBorrowState(selectAcceptBorrow);
            "
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mr-5"
          >
            Hoàn tất
          </button>
          <button
            @click="
              showModal = false;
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
import "@vuepic/vue-datepicker/dist/main.css";
import { Icon } from "@iconify/vue";
import { ref, computed, onMounted, watch, nextTick } from "vue";
import {
  getAcceptBorrowBook,
  updateAcceptBorrowBook,
  // updateCensorBook,
} from "../services/borrow_book.services";
import moment from "moment";
import { data } from "autoprefixer";

const acceptBorrows = ref([]);
const selectAcceptBorrow = ref(null)
const showModal = ref(false);
const showBookState = ref(false);
const selectedBookState = ref(false);
const setFine = ref(0);
const bookState = ["Nguyên vẹn", "Mất sách", "Hư hỏng"];
const errors = ref({})
// get readers API
onMounted(async () => {
  try {
    const res = await getAcceptBorrowBook();
    acceptBorrows.value = res.data;
  } catch (err) {
    console.error("❌ Lỗi gọi API:", err);
  }
});

function clearData() {
  showBookState.value = false;
  selectedBookState.value = false;
  errors.value = {}
}

async function removeBorrow(borrowState) {
  try {
    const data={
      state:"Huỷ bỏ"
    }
  console.log(data)
    await updateAcceptBorrowBook(data,borrowState._id)
    alert("Huỷ bỏ thành công")
    const res = await getAcceptBorrowBook();
    acceptBorrows.value = res.data;
  } catch (error) {
    console.error("❌ Lỗi gọi API:", error);
  }
}

async function updateAcceptBorrowState(borrowState) {
  if(!selectedBookState.value){
    errors.value.bookState = "Trạng thái sách không được trống"
    return
  }else {
    errors.value.bookState = null
  }

  try {
    let fine = 0;
    if (selectedBookState.value == "Mất sách") {
      fine = borrowState.book.price * 2;
    } else if (selectedBookState.value == "Hư hỏng") {
      fine = setFine.value;
    }
    const today = new Date();
    const validDate = new Date(addDate(borrowState.borrow_date));
    if (today > validDate) {
      fine +=
        (Math.floor((today - validDate) / (1000 * 60 * 60 * 24)) *
          borrowState.book.price *
          1) /
        4;
    }

    const data = {
      state: "Đã trả",
      return_date: moment().format("YYYY-MM-DD"),
      fine: fine,
    };

  

    console.log(data)
    await updateAcceptBorrowBook(data,borrowState._id)
    alert(`Nhận sách thành công: Mã đọc giả: ${borrowState.reader.id} - Mã sách: ${borrowState.book.id}`)
    const res = await getAcceptBorrowBook();
    showModal.value = false
    acceptBorrows.value = res.data;
  } catch (error) {
    console.error("❌ Lỗi gọi API:", error);
  }
}


const currentPage = ref(1);
const perPage = 5;
const totalPages = computed(() =>
  Math.ceil(filteredAcceptBorrow.value.length / perPage)
);
const paginatedAcceptBorrows = computed(() => {
  const start = (currentPage.value - 1) * perPage;
  return filteredAcceptBorrow.value.slice(start, start + perPage);
});

function nextPage() {
  if (currentPage.value < totalPages.value) currentPage.value++;
}
function prevPage() {
  if (currentPage.value > 1) currentPage.value--;
}

const searchQuery = ref("");
watch(searchQuery, () => {
  currentPage.value = 1;
});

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

function addDate(dateString) {
  const date = new Date(dateString);
  date.setDate(date.getDate() + 12);
  const result =
    date.getFullYear() +
    "-" +
    String(date.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(date.getDate()).padStart(2, "0");
  return result;
}

const filteredAcceptBorrow = computed(() => {

  if (!Array.isArray(acceptBorrows.value)) return [];
  if (!searchQuery.value) return acceptBorrows.value;

  const query = searchQuery.value.toLowerCase().trim();
  const keywords = query.split(/\s+/); // tách theo khoảng trắng (nhiều dấu cách vẫn ok)

  return acceptBorrows.value.filter((acceptBorrow) => {
    const result = `${stringToSlug(acceptBorrow.reader.id)} ${stringToSlug(acceptBorrow.book.id)}`.toLowerCase();

    // ít nhất 1 từ khóa khớp (hoặc tất cả - tùy bạn chọn every / some)
    return keywords.every((key) => result.includes(key.toLowerCase()));
  });
});

function formatId(index) {
  const start = (currentPage.value - 1) * perPage;
  return "R" + (start + index + 1).toString().padStart(3, "0");
}
</script>

