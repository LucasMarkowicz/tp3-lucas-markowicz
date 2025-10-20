<template>
  <div class="container-fluid">
    <Navbar />
    <main>
      <RouterView />
    </main>
  </div>
</template>

<script>
  import Navbar from './components/Navbar.vue'

  export default {
    name: 'App',
    components: {
      Navbar
    }
  }
</script>

<style scoped>
</style>
