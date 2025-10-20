<template>
  <div class="shadow-md rounded-md flex-1">
    <!-- header -->
    <p v-if="!books.length">⏳ Đang tải...</p>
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
          @click="handleDeleteBook(selectedIds)"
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
          <p>Thêm sách</p>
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
          <th class="px-2 py-4">Mã sách</th>
          <th class="px-2 py-4">Tên sách</th>
          <th class="px-2 py-4">Đơn giá</th>
          <th class="px-2 py-4">Hình ảnh</th>
          <th class="px-2 py-4">Thể loại</th>
          <th class="px-2 py-4">Số lượng tồn</th>
          <th class="px-2 py-4">Năm xuất bản</th>
          <th class="px-2 py-4">Tên NXB</th>
          <th class="px-2 py-4">Tên tác giả</th>
          <th class="px-2 py-4">Thao tác</th>
        </tr>
      </thead>
      <tbody class="bg-white text-left">
        <tr v-for="(book) in paginatedBooks" :key="book._id">
          <td class="p-2">
            <input
              type="checkbox"
              :value="book._id"
              v-model="selectedIds"
              name=""
              id=""
              class="w-4 h-4 mr-2 cursor-pointer"
            />
          </td>
          <td class="p-2">{{ book.id }}</td>
          <td class="p-2 w-46 text-ellipsis">{{ book.name }}</td>
          <td class="p-2">{{ book.price.toLocaleString() }} đ</td>
          <td class="p-2">
            <img :src="book.image" class="w-18 h-24" alt="" />
          </td>
          <td class="p-2">
            <div
              class="p-2 flex flex-col justify-start items-center"
              v-for="(kind, index) in book.kind"
              :key="index"
              :class="[
                'px-2 py-1 rounded text-sm border mb-1',
                kind.name === 'Viễn tưởng'
                  ? 'bg-blue-100 border-blue-300 text-blue-800'
                  : kind.name === 'Truyện tranh'
                  ? 'bg-green-100 border-green-300 text-green-800'
                  : kind.name === 'Hài hước'
                  ? 'bg-pink-100 border-pink-300 text-pink-800'
                  : kind.name === 'Khoa học'
                  ? 'bg-red-100 border-red-300 text-red-800'
                  : kind.name === 'Kinh dị'
                  ? 'bg-yellow-100 border-yellow-300 text-yellow-800'
                  : kind.name === 'Thơ văn'
                  ? 'bg-orange-100 border-orange-300 text-orange-800'
                  : kind.name === 'Giáo dục'
                  ? 'bg-brown-100 border-brown-300 text-brown-800'
                  : 'bg-gray-100 border-gray-300 text-gray-800',
              ]"
            >
              {{ kind.name }}
            </div>
          </td>
          <td class="p-2">
            {{ book.total_books - book.borrowed_count }}/{{ book.total_books }}
          </td>
          <td class="p-2">{{ book.publish_year }}</td>
          <td class="p-2 w-1/7">{{ book.publisher.name }}</td>
          <td class="p-2" v-html="book.author.join('<br>')"></td>
          <td class="p-2">
            <button
              class="text-yellow-500 mr-3 cursor-pointer"
              @click="editBook(book)"
            >
              <Icon icon="mdi:pencil" class="w-5 h-5" />
            </button>
            <button
              class="text-red-700 cursor-pointer"
              @click="handleDeleteBook(book._id)"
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
        Showing {{ paginatedBooks.length }} out of {{ filteredBook.length }}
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
          {{ editingBook ? "Cập nhập" : "Thêm sách" }}
        </h3>
        <!-- name of book, price -->
        <div class="flex mb-5 justify-between">
          <div class="flex flex-col mr-10 w-2/3">
            <p class="mb-1">Tên sách:</p>
            <input
              v-model="bookName"
              type="text"
              class="border border-gray-700 py-1 px-2"
            />
            <p v-if="errors.bookName" class="text-red-500 text-sm mt-1">
              {{ errors.bookName }}
            </p>
          </div>
          <div class="flex flex-col w-1/3">
            <p class="mb-1">Đơn giá:</p>
            <input
              v-model="price"
              type="number"
              class="border border-gray-700 py-1 px-2"
            />
            <p v-if="errors.price" class="text-red-500 text-sm mt-1">
              {{ errors.price }}
            </p>
          </div>
        </div>
        <!-- Author, kind -->
        <div class="flex mb-5 justify-between">
          <div class="flex flex-col w-2/3 mr-10">
            <p class="mb-1">Tác giả:</p>
            <input
              v-model="authorName"
              type="text"
              class="border border-gray-700 py-1 px-2"
            />
            <p v-if="errors.authorName" class="text-red-500 text-sm mt-1">
              {{ errors.authorName }}
            </p>
          </div>

          <div class="flex flex-col w-1/3">
            <p class="mb-1">Thể loại:</p>

            <div class="relative">
              <button
                class="w-full border-black text-gray-800 border px-2 py-1 cursor-pointer flex items-center justify-between"
                @click="showKindOfBook = !showKindOfBook"
              >
                <p class="mr-2">Thể loại</p>
                <Icon
                  :icon="
                    showKindOfBook
                      ? 'mdi:arrow-up-drop-circle-outline'
                      : 'mdi:arrow-down-drop-circle-outline'
                  "
                  class="w-6 h-6"
                ></Icon>
              </button>
              <div
                v-show="showKindOfBook"
                class="absolute cursor-pointer w-full max-h-40 overflow-y-auto"
              >
                <div
                  v-for="(option, index) in kindOfBook"
                  :key="index"
                  @click="toggle(option)"
                  class="bg-white px-3 py-2 border border-gray-300 hover:bg-gray-100"
                >
                  <input
                    type="checkbox"
                    class="mr-2 cursor-pointer"
                    :checked="selectedKind.includes(option._id)"
                    name=""
                    id=""
                  />
                  <span>{{ option.name }}</span>
                </div>
              </div>
            </div>
            <p v-if="errors.selectedKind" class="text-red-500 text-sm mt-1">
              {{ errors.selectedKind }}
            </p>
          </div>
        </div>
        <!-- publish year, publisherID, author -->
        <div class="flex mb-5 justify-between">
          <div class="flex flex-col mr-10 w-2/3">
            <p class="mb-1">Tên NXB:</p>

            <div class="relative w-full">
              <button
                class="border-black w-full text-gray-800 border px-2 py-1 cursor-pointer flex items-center justify-between"
                @click="showPublisher = !showPublisher"
              >
                <p>
                  {{ selectedPublisher ? selectedPublisher.name : "Chọn NXB" }}
                </p>
                <Icon
                  :icon="
                    showPublisher
                      ? 'mdi:arrow-up-drop-circle-outline'
                      : 'mdi:arrow-down-drop-circle-outline'
                  "
                  class="w-6 h-6"
                ></Icon>
              </button>

              <div
                v-show="showPublisher"
                class="absolute w-full cursor-pointer max-h-40 overflow-y-auto"
              >
                <div
                  v-for="option in publisherList"
                  :key="option.id"
                  @click="selectPublisher(option)"
                  class="bg-white px-3 py-2 border border-gray-300 hover:bg-gray-100"
                >
                  <p>{{ option.name }}</p>
                </div>
              </div>
              <p
                v-if="errors.selectedPublisher"
                class="text-red-500 text-sm mt-1"
              >
                {{ errors.selectedPublisher }}
              </p>
            </div>
          </div>
          <div class="flex flex-col w-1/3">
            <p class="mb-1">Năm xuất bản:</p>
            <input
              v-model="publishYear"
              type="number"
              class="border border-gray-700 py-1 px-2"
            />
            <p v-if="errors.publishYear" class="text-red-500 text-sm mt-1">
              {{ errors.publishYear }}
            </p>
          </div>
        </div>
        <!-- number of books, stock -->
        <div class="flex mb-5 w-1/3">
          <div class="flex flex-col w-full">
            <p class="mb-1">Tổng số sách:</p>
            <input
              type="number"
              class="border border-gray-700 py-1 px-2"
              v-model="numberOfBooks"
            />
            <p v-if="errors.numberOfBooks" class="text-red-500 text-sm mt-1">
              {{ errors.numberOfBooks }}
            </p>
          </div>
        </div>

        <div class="flex flex-col mr-10">
          <p class="mb-1">Hình ảnh:</p>
          <input
            type="file"
            accept="image/*"
            class="hidden"
            ref="fileInput"
            @change="onFileSelected"
          />
          <button
            class="bg-gray-100 border-gray-300 text-gray-800 border px-2 py-1 rounded-lg cursor-pointer w-1/5"
            @click="$refs.fileInput.click()"
          >
            Tải hình ảnh
          </button>
          <p v-if="errors.selectedFile" class="text-red-500 text-sm mt-1">
            {{ errors.selectedFile }}
          </p>

          <div v-if="preview" class="mt-3">
            <img
              :src="preview"
              alt="Preview"
              class="object-cover rounded-lg border w-1/5"
            />
          </div>
        </div>

        <div class="flex justify-end">
          <button
            @click="handleUpdateAndCreateBook()"
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mr-5"
          >
            {{ editingBook ? "Cập nhập" : "Thêm sách" }}
          </button>
          <button
            @click="
              showModal = false;
              errors = [];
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
import { Icon } from "@iconify/vue";
import {
  ref,
  computed,
  onMounted,
  watch,
  nextTick,
  onBeforeUnmount,
} from "vue";
import {
  getBooks,
  createBook,
  deleteBook,
  updateBook,
} from "../services/book.services";
import { getKinds } from "../services/kind.services";
import { getPublishers } from "../services/publisher.services";

const books = ref([]);
const kindOfBook = ref([]);
const publisherList = ref([]);
// get books API

onBeforeUnmount(() => {
  console.log("Books unmounted");
});
onMounted(async () => {
  try {
    const res = await getBooks();
    const resKinds = await getKinds();
    const resPublishers = await getPublishers();

    console.log("Books component mounted");

    books.value = res.data;
    kindOfBook.value = resKinds.data;
    publisherList.value = resPublishers.data;
  } catch (err) {
    console.error("❌ Lỗi gọi API:", err);
  }
});

async function handleDeleteBook(id) {
  try {
    if (Array.isArray(id)) {
      for (var item of id) {
        await deleteBook(item);
      }
    } else {
      await deleteBook(id);
    }
    const res = await getBooks();
    books.value = res.data;
  } catch (error) {
    console.error("❌ Lỗi gọi API:", error);
  }
}

async function handleUpdateAndCreateBook() {
  validateForm();
  if (Object.keys(errors.value).length > 0) return;
  try {
    const formData = new FormData();
    formData.append("name", bookName.value);
    // formData.append("author", JSON.stringify(authorName.value.split(",").map(a => a.trim())));
    authorName.value
      .split(",")
      .map((a) => a.trim())
      .forEach((a) => {
        formData.append("author[]", a);
      });
    formData.append("publish_year", publishYear.value);
    formData.append("total_books", numberOfBooks.value);
    formData.append("publisher_id", selectedPublisher.value._id);
    formData.append("price", price.value);
    // formData.append("image", selectedFile.value);

    if (selectedFile.value) {
      formData.append("image", selectedFile.value);
    }

    selectedKind.value.forEach((id) => {
      formData.append("kind[]", id);
    });

    if (editingBook.value) {
      await updateBook(formData, editingBook.value._id);
      editingBook.value = null;
    } else {
      await createBook(formData);
    }

    if (Object.keys(errors.value).length === 0) {
      showModal.value = false;
      // setTimeout(()=>{
      //   alert(`✅ Lưu thành công: ${bookName.value}`);

      // },1500)
      await nextTick();
      alert(`Lưu thành công: ${bookName.value}`);
    }
    const res = await getBooks();
    books.value = res.data;
    clearData();
  } catch (error) {
    console.error("❌ Lỗi gọi API:", error);
  }
}

const currentPage = ref(1);
const perPage = 5;
const totalPages = computed(() =>
  Math.ceil(filteredBook.value.length / perPage)
);
const paginatedBooks = computed(() => {
  const start = (currentPage.value - 1) * perPage;
  return filteredBook.value.slice(start, start + perPage);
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
      books.value.length > 0 &&
      books.value.every((book) => selectedIds.value.includes(book._id))
    );
  },
  set(value) {
    if (value) {
      selectedIds.value = books.value.map((book) => book._id);
    } else {
      selectedIds.value = selectedIds.value.filter(
        (id) => !books.value.map((b) => b._id).includes(id)
      );
    }
  },
});
const showModal = ref(false);
const showKindOfBook = ref(false);
const showPublisher = ref(false);
const editingBook = ref(null);
const searchQuery = ref("");
watch(searchQuery, () => {
  currentPage.value = 1;
});

function toggle(option) {
  if (selectedKind.value.includes(option._id)) {
    selectedKind.value = selectedKind.value.filter((o) => o !== option._id);
  } else {
    selectedKind.value.push(option._id);
  }
}
function selectPublisher(option) {
  selectedPublisher.value = option;
  showPublisher.value = false;
}

const preview = ref(null);
function onFileSelected(event) {
  const file = event.target.files[0];
  if (!file) return;
  console.log(file);
  selectedFile.value = file; // Lưu file tạm để sau này gửi lên server
  preview.value = URL.createObjectURL(file); // Preview ảnh local
}

const bookName = ref("");
const authorName = ref("");
const publishYear = ref(2025);
const numberOfBooks = ref(null);
const selectedKind = ref([]);
const selectedPublisher = ref(null);
const price = ref(null);
const errors = ref([]);
const selectedFile = ref(null);

function validateForm() {
  errors.value = {};
  showKindOfBook.value = false;
  showPublisher.value = false;
  if (!bookName.value) {
    errors.value.bookName = "Tên sách không được để trống";
  }
  if (!price.value || price.value <= 0) {
    errors.value.price = "Giá sách phải lớn hơn 0";
  } else if (!(price.value >= 10000 && price.value <= 10000000)) {
    errors.value.price = "Giá sách không hợp lệ";
  }
  if (authorName.value.length === 0) {
    errors.value.authorName = "Tên tác giả không được để trống";
  }
  if (
    !(publishYear.value > 1000 && publishYear.value <= new Date().getFullYear())
  ) {
    errors.value.publishYear = "Năm xuất bản không hợp lệ";
  }
  if (!numberOfBooks.value || numberOfBooks.value <= 0) {
    errors.value.numberOfBooks = "Số lượng sách phải lớn hơn 0";
  }
  if (!selectedPublisher.value) {
    errors.value.selectedPublisher = "Nhà xuất bản không được để trống";
  }
  if (selectedKind.value.length === 0) {
    errors.value.selectedKind = "Phải chọn ít nhất 1 thể loại";
  }
  if (!selectedFile.value && !editingBook.value) {
    errors.value.selectedFile = "Hình ảnh không được để trống";
  }
}

function clearData() {
  if (editingBook.value) {
    editingBook.value = null;
  }
  bookName.value = "";
  authorName.value = "";
  publishYear.value = 2025;
  numberOfBooks.value = null;
  price.value = null;
  selectedKind.value = [];
  selectedPublisher.value = null;
  selectedFile.value = null;
  preview.value = null;
  showPublisher.value = false;
  showKindOfBook.value = false;
}

function editBook(book) {
  editingBook.value = book;
  bookName.value = book.name;
  authorName.value = book.author.join(",");
  publishYear.value = book.publish_year;
  numberOfBooks.value = book.total_books;
  price.value = book.price;
  selectedKind.value = book.kind.map((k) => k._id);
  selectedPublisher.value = book.publisher;
  selectedFile.value = null;
  preview.value = book.image;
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

const filteredBook = computed(() => {
  if (!Array.isArray(books.value)) return [];
  if (!searchQuery.value) return books.value;
  const query = searchQuery.value.toLowerCase();
  return books.value.filter((book) =>
    stringToSlug(book.name).toLowerCase().includes(stringToSlug(query))
  );
});

function formatBookId(index) {
  const start = (currentPage.value - 1) * perPage;
  return "B" + (start + index + 1).toString().padStart(3, "0");
}
</script>

