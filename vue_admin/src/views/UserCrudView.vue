<template>
  <pre>{{ books }}</pre>
</template>

<script>
const books = ref([])
onMounted(async()=>{
  const res = await getBooks()
  console.log(res.data)
  books.value = res.data
})
</script>

