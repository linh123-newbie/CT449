import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// import 'bootstrap/dist/css/bootstrap.min.css'
// import 'bootstrap/dist/js/bootstrap.bundle.min.js'  // cho dropdown, collapse, modal hoạt động
import './style.css'
import { Icon } from "@iconify/vue";

const app = createApp(App)

app.use(router).component('Icon',Icon)

app.mount('#app')
