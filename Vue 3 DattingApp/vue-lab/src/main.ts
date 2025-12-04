// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'   // якщо є router
import './assets/css/index.css'  // <- підключаємо Tailwind

createApp(App).use(router).mount('#app')
