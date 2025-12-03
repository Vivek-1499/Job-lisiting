import './assets/main.css'
import 'primeicons/primeicons.css'

import { createApp } from 'vue'
import basics from './basics.vue'
import App from './App.vue'
import App2 from './App2.vue'
import router from './router'

import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'

const app = createApp(App)

app.use(router)
app.use(Toast)

app.mount('#app')
