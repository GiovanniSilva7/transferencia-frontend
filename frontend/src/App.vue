<template>
  <div id="app">
    <nav class="navbar">
      <h1> Sistema de Transferências</h1>
      <ul>
        <li><router-link to="/">Agendar</router-link></li>
        <li><router-link to="/extrato">Extrato</router-link></li>
      </ul>
    </nav>

    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<script setup>
</script>

<style>
/* ====== Layout global ====== */
html, body, #app {
  height: 100%;
  margin: 0;
  padding: 0;
  background-color: #f8f9fa;
  font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

/* ====== Navbar ====== */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #007bff;
  color: white;
  padding: 1rem 2rem;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.navbar h1 {
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0;
}

.navbar ul {
  list-style: none;
  display: flex;
  gap: 1.2rem;
  margin: 0;
  padding: 0;
}

.navbar a {
  color: white;
  text-decoration: none;
  font-weight: 600;
}

.navbar a.router-link-active {
  text-decoration: underline;
}

/* ====== Container principal ====== */
.container {
  max-width: 900px;
  margin: 2rem auto;
  padding: 1.5rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

/* ====== Responsividade ====== */
@media (max-width: 768px) {
  .navbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .navbar ul {
    flex-direction: column;
    width: 100%;
    margin-top: 1rem;
  }
}
</style>

