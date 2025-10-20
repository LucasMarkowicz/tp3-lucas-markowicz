<template>
  <div class="container mt-4">
    <h2>Formulario</h2>
    
    <form @submit.prevent="submitForm" class="mb-4">
      <div class="mb-3">
        <label for="nombre" class="form-label">Nombre</label>
        <input 
          type="text" 
          class="form-control" 
          :class="{ 'is-invalid': errors.nombre }"
          id="nombre" 
          v-model="form.nombre"
          @blur="validateNombre"
        >
        <div v-if="errors.nombre" class="invalid-feedback">
          {{ errors.nombre }}
        </div>
      </div>

      <div class="mb-3">
        <label for="edad" class="form-label">Edad</label>
        <input 
          type="number" 
          class="form-control" 
          :class="{ 'is-invalid': errors.edad }"
          id="edad" 
          v-model="form.edad"
          @blur="validateEdad"
        >
        <div v-if="errors.edad" class="invalid-feedback">
          {{ errors.edad }}
        </div>
      </div>

      <div class="mb-3">
        <label for="email" class="form-label">Email</label>
        <input 
          type="email" 
          class="form-control" 
          :class="{ 'is-invalid': errors.email }"
          id="email" 
          v-model="form.email"
          @blur="validateEmail"
        >
        <div v-if="errors.email" class="invalid-feedback">
          {{ errors.email }}
        </div>
      </div>

      <button type="submit" class="btn btn-primary" :disabled="!isFormValid">
        Enviar
      </button>
    </form>

    <div v-if="usuarios.length > 0">
      <h3>Datos Ingresados</h3>
      <table class="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Edad</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(usuario, index) in usuarios" :key="index">
            <td>{{ usuario.nombre }}</td>
            <td>{{ usuario.edad }}</td>
            <td>{{ usuario.email }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Formulario',
  data() {
    return {
      form: {
        nombre: '',
        edad: '',
        email: ''
      },
      errors: {
        nombre: '',
        edad: '',
        email: ''
      },
      usuarios: []
    }
  },
  computed: {
    isFormValid() {
      return this.form.nombre && 
             this.form.edad && 
             this.form.email && 
             !this.errors.nombre && 
             !this.errors.edad && 
             !this.errors.email
    }
  },
  methods: {
    validateNombre() {
      if (!this.form.nombre) {
        this.errors.nombre = 'El nombre es un campo requerido'
      } else if (this.form.nombre.length < 5 || this.form.nombre.length > 15) {
        this.errors.nombre = 'El nombre debe tener entre 5 y 15 caracteres'
      } else {
        this.errors.nombre = ''
      }
    },
    validateEdad() {
      if (!this.form.edad) {
        this.errors.edad = 'La edad es un campo requerido'
      } else {
        const edad = parseInt(this.form.edad)
        if (isNaN(edad) || edad < 18 || edad > 120) {
          this.errors.edad = 'La edad debe estar entre 18 y 120 años'
        } else {
          this.errors.edad = ''
        }
      }
    },
    validateEmail() {
      if (!this.form.email) {
        this.errors.email = 'El email es un campo requerido'
      } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(this.form.email)) {
          this.errors.email = 'El email debe tener un formato válido'
        } else {
          this.errors.email = ''
        }
      }
    },
    submitForm() {
      this.validateNombre()
      this.validateEdad()
      this.validateEmail()

      if (this.isFormValid) {
        this.usuarios.push({
          nombre: this.form.nombre,
          edad: parseInt(this.form.edad),
          email: this.form.email
        })

        this.form = {
          nombre: '',
          edad: '',
          email: ''
        }
        this.errors = {
          nombre: '',
          edad: '',
          email: ''
        }
      }
    }
  }
}
</script>

<style scoped>
</style>
