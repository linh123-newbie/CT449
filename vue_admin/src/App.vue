<template>
  <!-- <h1 class="text-3xl font-bold underline">Hello world!</h1> -->
   <!-- <div>
    <Navbar v-if="!['/login','/loginEmployee','/loginAdmin'].includes(route.path)" :isOpen="isOpen"></Navbar>
    <Sidebar v-if="!['/login','/loginEmployee','/loginAdmin'].includes(route.path)" :isOpen = "isOpen" @toggle="toggleSidebar"></Sidebar>
   <router-view/>
   </div> -->
<router-view/>

</template>

<script setup>
import {ref} from 'vue'
import { useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue';
import Sidebar from './components/Sidebar.vue'

const route = useRoute()
const isOpen = ref(true)
const toggleSidebar = () => (isOpen.value = !isOpen.value)
</script>
<style>
</style>