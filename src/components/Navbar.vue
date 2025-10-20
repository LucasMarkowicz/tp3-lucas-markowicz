<template>
    <nav class="navbar navbar-expand-lg navbar-light bg-light mb-4">
        <div class="container">
            <RouterLink class="navbar-brand" to="/">TP3 - Vue CLI</RouterLink>
            <div class="navbar-nav">
                <RouterLink class="nav-link" to="/">Inicio</RouterLink>
                <RouterLink class="nav-link" to="/formulario">Formulario</RouterLink>
                <RouterLink class="nav-link" to="/usuarios">Usuarios</RouterLink>
            </div>
        </div>
    </nav>
</template>


<script>
export default {
    name: 'Navbar',
    data() {
        return {

        }
    },
    methods: {

    },
    computed: {

    }
}
</script>


<style scoped></style>