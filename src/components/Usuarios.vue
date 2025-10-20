<template>
  <div class="container mt-4">
    <h2>Usuarios</h2>
    
    <div v-if="loading" class="text-center">
      <p>Cargando usuarios...</p>
    </div>

    <div v-else-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <div v-else-if="usuarios.length > 0">
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Teléfono</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="usuario in usuarios" :key="usuario.id">
            <td>{{ usuario.id }}</td>
            <td>{{ usuario.nombre }}</td>
            <td>{{ usuario.email }}</td>
            <td>{{ usuario.telefono }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="text-center text-muted">
      <p>No hay usuarios disponibles.</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'Usuarios',
  data() {
    return {
      usuarios: [],
      loading: false,
      error: null,
      datosReales: false
    }
  },
  methods: {
    getDatosEjemplo() {
      return [
        {
          id: 1,
          nombre: 'Juan Pérez',
          email: 'juan.perez@email.com',
          telefono: '+54 11 1234-5678'
        },
        {
          id: 2,
          nombre: 'María García',
          email: 'maria.garcia@email.com',
          telefono: '+54 11 2345-6789'
        },
        {
          id: 3,
          nombre: 'Carlos López',
          email: 'carlos.lopez@email.com',
          telefono: '+54 11 3456-7890'
        },
        {
          id: 4,
          nombre: 'Ana Martínez',
          email: 'ana.martinez@email.com',
          telefono: '+54 11 4567-8901'
        },
        {
          id: 5,
          nombre: 'Luis Rodríguez',
          email: 'luis.rodriguez@email.com',
          telefono: '+54 11 5678-9012'
        }
      ]
    },
    async fetchUsuarios() {
      this.loading = true
      this.error = null
      
      try {
        const response = await axios.get('https://68f6c024f7fb897c66137b33.mockapi.io/users')
        
        if (!response.data || response.data.length === 0) {
          console.log('API no tiene datos, usando datos de ejemplo')
          this.usuarios = this.getDatosEjemplo()
          this.datosReales = false
        } else {
          console.log('Datos obtenidos de mockapi.io:', response.data)
          this.usuarios = response.data
          this.datosReales = true
        }
      } catch (error) {
        console.error('Error al obtener usuarios:', error)
        this.error = 'No se pudieron cargar los usuarios. Verificando conexión...'
        
        console.log('Error en la conexión, usando datos de ejemplo')
        this.usuarios = this.getDatosEjemplo()
        this.datosReales = false
      } finally {
        this.loading = false
      }
    }
  },
  mounted() {
    this.fetchUsuarios()
  }
}
</script>

<style scoped>
</style>
