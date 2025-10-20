<template>
  <div class="shadow-md rounded-md flex-1">
    <!-- header -->
     <!-- <p v-if="!censorships.length">⏳ Đang tải...</p> -->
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
          <th class="px-2 py-4">Số lượng tồn</th>
          <th class="px-2 py-4">Hạn giữ</th>
          <th class="px-2 py-4">Trạng thái</th>
          <th class="px-2 py-4">Thao tác</th>
        </tr>
      </thead>
      <tbody class="bg-white text-left">
        <tr v-for="censor in paginatedCensorships" :key="censor._id">
          <td class="p-2">
            <!-- {{ censor.reader.last_name }} {{ censor.reader.first_name }} -->
              {{ censor.reader.id }}
          </td>
          <!-- <td class="p-2 w-1/4">{{ censor.book.name }}</td> -->
          <td class="p-2">{{ censor.book.id }}</td>
          <td class="p-2">{{ censor.request_at }}</td>
          <td class="p-2">
            {{ censor.book.total_books - censor.borrowed_count }}
          </td>
          <td class="p-2 flex flex-col">
            <p>{{ censor.hold_date == null ? "" : censor.hold_date }}</p>
            <p>
              {{
                censor.hold_date == null
                  ? ""
                  : calculateHoldDate(censor.hold_date) <= 0
                  ? "• Còn 0 ngày"
                  : "• Còn " + calculateHoldDate(censor.hold_date) + " ngày"
              }}
            </p>
            <!-- {{ censor.hold_date==null?"": calculateHoldDate(censor.hold_date)+" ngày"}} -->
          </td>
          <td class="p-2">
            <div
              :class="[
                'px-2 py-1 rounded text-sm border mb-1 w-fit',
                censor.state === 'Chờ duyệt'
                  ? 'bg-green-100 border-green-300 text-green-800'
                  : censor.state === 'Chờ nhận sách'
                  ? 'bg-yellow-100 border-yellow-300 text-yellow-800'
                  : censor.state === 'Quá hạn giữ'
                  ? 'bg-red-100 border-red-300 text-red-800'
                  : 'bg-gray-100 border-gray-300 text-gray-800',
              ]"
            >
              {{ censor.state }}
            </div>
          </td>
          <td class="p-2">
            <button class="cursor-pointer" @click="deleteCensorState(censor)">
              <Icon :icon="'mdi:delete'" class="w-8 h-8 text-orange-800"></Icon>
            </button>
            <button
              v-if="
                (censor.book.total_books - censor.borrowed_count > 0 ||
                  censor.state == 'Chờ nhận sách') &&
                censor.state != 'Quá hạn giữ'
              "
              @click="updateCensorState(censor)"
              class="text-green-500 ml-3 cursor-pointer"
            >
              <Icon
                :icon="
                  censor.state === 'Chờ duyệt'
                    ? 'mdi:check-circle'
                    : 'mdi:account-check'
                "
                class="w-8 h-8"
                :class="
                  censor.state === 'Chờ duyệt'
                    ? 'text-green-500'
                    : censor.state === 'Chờ nhận sách'
                    ? 'text-yellow-500'
                    : 'text-orange-500'
                "
              />
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    <!-- Footer -->
    <div class="flex justify-between items-center p-3 text-sm text-gray-600">
      <p>
        Showing {{ paginatedCensorships.length }} out of
        {{ filteredCensorship.length }}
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
import { ref, computed, onMounted, watch, nextTick } from "vue";
import {
  getCensorBooks,
  updateCensorBook,
} from "../services/borrow_book.services";
import moment from "moment";
const censorships = ref([]);
const roleList = ["Nhân viên", "Quản lý", "Admin"];

// get readers API
onMounted(async () => {
  try {
    const res = await getCensorBooks();
    censorships.value = res.data;
  } catch (err) {
    console.error("❌ Lỗi gọi API:", err);
  }
});
async function deleteCensorState(censorship) {
  let data ={}
  if (censorship.state == "Chờ nhận sách") {
      data = {
        state: "Huỷ bỏ",
        borrow_date: null,
        employee_id: null,
        fine: null,
      };
    } else {
      data = {
        state: "Huỷ bỏ",
        hold_date: moment().add(14, "days").format("YYYY-MM-DD"),
        borrow_date: null,
        employee_id: null,
        fine: null,
      };
    }
    await updateCensorBook(data, censorship._id);
    alert("Xoá thành công");
  const res = await getCensorBooks();

  censorships.value = res.data;
}
async function updateCensorState(censorship) {
  try {
    let data = {};
    if (censorship.state == "Chờ nhận sách") {
      data = {
        state: "Đang mượn",
        borrow_date: moment().format("YYYY-MM-DD"),
        employee_id: localStorage.getItem("employee_id"),
        fine: null,
      };
    } else {
      data = {
        state: "Chờ nhận sách",
        hold_date: moment().add(14, "days").format("YYYY-MM-DD"),
      };
    }

    await updateCensorBook(data, censorship._id);
    const res = await getCensorBooks();
    if (censorship.state == "Chờ nhận sách") {
      alert(
        `Cho mượn thành công: Mã đọc giả: ${censorship.reader.id} - Mã sách: ${censorship.book.id}`
      );
    } else if (censorship.state == "Chờ duyệt") {
      alert(
        `Duyệt thành công: Mã đọc giả: ${censorship.reader.id} - Mã sách: ${censorship.book.id}`
      );
    }

    censorships.value = res.data;
  } catch (error) {
    console.error("❌ Lỗi gọi API:", error);
  }
}

function calculateHoldDate(date) {
  return moment(date).diff(moment(), "days");
}

const currentPage = ref(1);
const perPage = 5;
const totalPages = computed(() =>
  Math.ceil(filteredCensorship.value.length / perPage)
);
const paginatedCensorships = computed(() => {
  const start = (currentPage.value - 1) * perPage;
  return filteredCensorship.value.slice(start, start + perPage);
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

// function editEmployee(employee) {
//   editingEmployee.value = employee;
//   name.value = employee.name;
//   phone.value = employee.phone;
//   selectedRole.value = employee.role;
//   address.value = employee.address;

//   showModal.value = true;
// }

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

const filteredCensorship = computed(() => {
  if (!Array.isArray(censorships.value)) return [];
  if (!searchQuery.value) return censorships.value;

  const query = searchQuery.value.toLowerCase().trim();
  const keywords = query.split(/\s+/); // tách theo khoảng trắng (nhiều dấu cách vẫn ok)

  return censorships.value.filter((censorship) => {
    const result = `${stringToSlug(censorship.reader.id)} ${stringToSlug(censorship.book.id)}`.toLowerCase();

    // ít nhất 1 từ khóa khớp (hoặc tất cả - tùy bạn chọn every / some)
    return keywords.every((key) => result.includes(key.toLowerCase()));
  });
});


function formatId(index) {
  const start = (currentPage.value - 1) * perPage;
  return "R" + (start + index + 1).toString().padStart(3, "0");
}
</script>

