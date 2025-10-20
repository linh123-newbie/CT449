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
          <th class="px-2 py-4">Ngày trả</th>
          <th class="px-2 py-4">Mã nhân viên</th>
          <th class="px-2 py-4">Tên nhân viên</th>
          <th class="px-2 py-4">Trạng thái</th>
          <th class="px-2 py-4">Tiền phạt</th>
          <th class="px-2 py-4">Thao tác</th>
        </tr>
      </thead>
      <tbody class="bg-white text-left">
        <tr v-for="borrow in paginatedBorrows" :key="borrow._id">
          <td class="p-2">
            <!-- {{ borrow.reader.last_name }} {{ borrow.reader.first_name }} -->
              {{ borrow.reader.id }}
          </td>
          <!-- <td class="p-2 w-1/4">{{ borrow.book.name }}</td> -->
          <td class="p-2">{{ borrow.book.id }}</td>
          <td class="p-2">{{ borrow.request_at }}</td>
          <td class="p-2">{{ borrow.borrow_date }}</td>
          <td class="p-2">{{ borrow.return_date }}</td>
          <td class="p-2">{{ borrow.employee.id }}</td>
          <td class="p-2">{{ borrow.employee.name }}</td>
          <td class="p-2">
            <div
              :class="[
                'px-2 py-1 rounded text-sm border mb-1 w-fit',
                borrow.state === 'Đã trả'
                  ? 'bg-green-100 border-green-300 text-green-800'
                  : borrow.state === 'Quá hạn giữ' || borrow.state === 'Huỷ bỏ'
                  ? 'bg-gray-100 border-gray-300 text-gray-800'
                  : borrow.state === 'Trả sách trễ'
                  ? 'bg-red-100 border-red-300 text-red-800'
                  : borrow.state === 'Đang mượn'
                  ? 'bg-yellow-100 border-yellow-300 text-yellow-800'
                  : 'bg-orange-100 border-orange-300 text-orange-800',
              ]"
            >
              {{ borrow.state }}
            </div>
          </td>
          <td class="p-2">{{ borrow.fine }}</td>

          <td class="p-2">
            <!-- @click="updateCensorState(censor, action = 'Huỷ bỏ')" -->
            <button @click="handleDeleteBorrowBook(borrow._id)" class="cursor-pointer">
              <Icon :icon="'mdi:delete'" class="w-8 h-8 text-orange-800"></Icon>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    <!-- Footer -->
    <div class="flex justify-between items-center p-3 text-sm text-gray-600">
      <p>
        Showing {{ paginatedBorrows.length }} out of
        {{ filteredBorrow.length }}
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
  </div>
</template>

<script setup>
import "@vuepic/vue-datepicker/dist/main.css";
import { Icon } from "@iconify/vue";
import { deleteBorrowBook } from "../services/borrow_book.services";
import { ref, computed, onMounted, watch, nextTick } from "vue";
import {
  getBorrowBooks,
  // updateCensorBook,
} from "../services/borrow_book.services";
import moment from "moment";
const borrows = ref([]);

// get readers API
onMounted(async () => {
  try {
    const res = await getBorrowBooks();
    borrows.value = res.data;
  } catch (err) {
    console.error("❌ Lỗi gọi API:", err);
  }
});


async function handleDeleteBorrowBook(id) {
  try {
    if (Array.isArray(id)) {
      for (var item of id) {
        await deleteBorrowBook(item);
      }
    } else {
      await deleteBorrowBook(id);
    }
    alert("Xoá thành công")
    const res = await getBorrowBooks();
    borrows.value = res.data;
  } catch (error) {
    console.error("❌ Lỗi gọi API:", error);
  }
}



const currentPage = ref(1);
const perPage = 5;
const totalPages = computed(() =>
  Math.ceil(filteredBorrow.value.length / perPage)
);
const paginatedBorrows = computed(() => {
  const start = (currentPage.value - 1) * perPage;
  return filteredBorrow.value.slice(start, start + perPage);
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

const filteredBorrow = computed(() => {

   if (!Array.isArray(borrows.value)) return [];
  if (!searchQuery.value) return borrows.value;

  const query = searchQuery.value.toLowerCase().trim();
  const keywords = query.split(/\s+/); // tách theo khoảng trắng (nhiều dấu cách vẫn ok)

  return borrows.value.filter((borrow) => {
    const result = `${stringToSlug(borrow.reader.id)} ${stringToSlug(borrow.book.id)}`.toLowerCase();

    // ít nhất 1 từ khóa khớp (hoặc tất cả - tùy bạn chọn every / some)
    return keywords.every((key) => result.includes(key.toLowerCase()));
  });

});

function formatId(index) {
  const start = (currentPage.value - 1) * perPage;
  return "R" + (start + index + 1).toString().padStart(3, "0");
}
</script>

