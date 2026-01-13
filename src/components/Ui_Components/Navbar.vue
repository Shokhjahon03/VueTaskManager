<template>
  <nav class="navbar">
    <div class="container">
      <div class="navbar-content">
        <router-link to="/" class="navbar-brand">
          <h2>Vue CRUD</h2>
        </router-link>
        <ul class="navbar-menu">
          <li>
            <router-link to="/" class="navbar-link" active-class="active">
              Bosh Sahifa
            </router-link>
          </li>
          <li>
            <router-link to="/tasks" class="navbar-link" active-class="active">
              Tasks
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>

<style scoped>
.navbar {
  background: white;
  border-bottom: 2px solid #000000;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 16px 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;
}

.navbar-brand {
  text-decoration: none;
  color: #000000;
}

.navbar-brand h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.navbar-menu {
  display: flex;
  list-style: none;
  gap: 24px;
  margin: 0;
  padding: 0;
  align-items: center;
}

.navbar-link {
  text-decoration: none;
  color: #000000;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.3s ease;
  display: block;
}

.navbar-link:hover {
  color: white;
  background: #000000;
}

.navbar-link.active {
  color: white;
  background: #000000;
  font-weight: 600;
}

@media (max-width: 768px) {
  .navbar-content {
    flex-direction: column;
    gap: 16px;
  }

  .navbar-menu {
    width: 100%;
    justify-content: center;
    gap: 16px;
  }
}
</style>
