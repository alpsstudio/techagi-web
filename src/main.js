import { createApp } from 'vue'
import { createHead } from '@unhead/vue' // Gunakan createHead
import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)
const head = createHead()

app.use(head) // Daftarkan plugin
app.use(router)

app.mount('#app')