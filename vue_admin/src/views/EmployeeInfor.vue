<template>
  <div class="flex flex-col">
    
    <div class="flex">
      <p class="mr-2 font-bold">Tên:</p>
      <p>{{ employeeStore.name }}</p>
    </div>
    <div class="flex">
      <p class="mr-2 font-bold">Địa chỉ:</p>
      <p>{{ employeeStore.address }}</p>
    </div>
    <div class="flex">
      <p class="mr-2 font-bold">SDT:</p>
      <p>{{ employeeStore.phone }}</p>
    </div>
  </div>
</template>

<script setup>
import { useEmployeeStore } from "../stores/employeeStore";
const employeeStore = useEmployeeStore();
console.log(employeeStore.name)
console.log("HELLO WORLD")
</script>

