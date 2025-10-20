import { createRouter, createWebHistory } from "vue-router"

import Home from "./components/Home.vue"
import Formulario from "./components/Formulario.vue"
import Usuarios from "./components/Usuarios.vue"

const routes = [
    { path: '/', component: Home  },
    { path: '/formulario', component: Formulario  },
    { path: '/usuarios', component: Usuarios  },
    { path: '/:pathmatch(.*)*', redirect: '/' }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router