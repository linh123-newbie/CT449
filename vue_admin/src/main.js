import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { Icon } from "@iconify/vue";
import { createPinia } from 'pinia'

const pinia = createPinia()
createApp(App).use(pinia).use(router).component('Icon',Icon).mount('#app')
