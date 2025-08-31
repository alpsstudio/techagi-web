<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { supabase } from '../lib/supabaseClient';

// Untuk menampung input dari form
const email = ref('');
const password = ref('');
const loading = ref(false);

// Gunakan router untuk redirect setelah login berhasil
const router = useRouter();

// Fungsi yang dijalankan saat tombol login diklik
const handleLogin = async () => {
  try {
    loading.value = true;
    // Perintah untuk login menggunakan Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    });
    
    // Jika ada error (misal: password salah), tampilkan pesan
    if (error) throw error;
    
    // Jika berhasil, arahkan ke halaman admin
    router.push('/admin');

  } catch (error) {
    alert('Login Gagal: ' + error.message);
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="login-container">
    <div class="login-box">
      <h2>Admin Panel Login</h2>
      <p>Silakan masuk untuk mengelola konten website.</p>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Email</label>
          <input 
            type="email" 
            id="email" 
            v-model="email" 
            placeholder="email@anda.com" 
            required 
          />
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <input 
            type="password" 
            id="password" 
            v-model="password" 
            placeholder="••••••••" 
            required 
          />
        </div>
        <button type="submit" class="btn-login" :disabled="loading">
          {{ loading ? 'Memproses...' : 'Login' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f4f7f6;
}
.login-box {
  background: white;
  padding: 2.5rem;
  border-radius: 10px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  text-align: center;
}
h2 {
  margin-top: 0;
  margin-bottom: 0.5rem;
  color: #1a202c;
}
p {
  margin-bottom: 2rem;
  color: #4a5568;
}
.form-group {
  margin-bottom: 1.5rem;
  text-align: left;
}
label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #2d3748;
}
input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #cbd5e0;
  border-radius: 5px;
  box-sizing: border-box;
}
.btn-login {
  width: 100%;
  padding: 0.8rem;
  border: none;
  background-color: #42b883;
  color: white;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.btn-login:hover {
  background-color: #349a6a;
}
.btn-login:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>