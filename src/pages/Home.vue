<template>
  <div class="home-page">
    <div class="hero-section">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">Vue.js CRUD Ilovasi</h1>
          <p class="hero-subtitle">
            Jsonplaceholder API yordamida yaratilgan to'liq funksional CRUD ilovasi
          </p>
          <div class="hero-features">
            <div class="feature-card">
              <div class="feature-icon">✨</div>
              <h3>Yaratish (Create)</h3>
              <p>Yangi postlar yarating</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">📖</div>
              <h3>O'qish (Read)</h3>
              <p>Barcha postlarni ko'ring</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">✏️</div>
              <h3>Yangilash (Update)</h3>
              <p>Postlarni tahrirlang</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🗑️</div>
              <h3>O'chirish (Delete)</h3>
              <p>Postlarni o'chiring</p>
            </div>
          </div>
          <router-link to="/tasks" class="btn-primary-large">
            Tasklar bilan ishlashni boshlash →
          </router-link>
        </div>
      </div>
    </div>

    <div class="info-section">
      <div class="container">
        <div class="info-grid">
          <div class="info-card">
            <h3>Texnologiyalar</h3>
            <ul>
              <li>Vue.js 3</li>
              <li>Pinia (State Management)</li>
              <li>Vue Router</li>
              <li>Axios</li>
              <li>Jsonplaceholder API</li>
            </ul>
          </div>
          <div class="info-card">
            <h3>Xususiyatlar</h3>
            <ul>
              <li>Responsive dizayn</li>
              <li>Zamonaviy UI/UX</li>
              <li>Modal oynalar</li>
              <li>Loading holatlar</li>
              <li>Xatoliklarni boshqarish</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: #000000;
}

.hero-section {
  padding: 120px 20px 80px;
  color: white;
}

.hero-content {
  text-align: center;
  max-width: 1000px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 24px;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.25rem;
  margin-bottom: 60px;
  opacity: 0.95;
  line-height: 1.6;
}

.hero-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  margin-bottom: 48px;
}

.feature-card {
  background: white;
  padding: 32px 24px;
  border-radius: 16px;
  border: 2px solid white;
  transition: all 0.3s ease;
  color: #000000;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 16px;
}

.feature-card h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.feature-card p {
  font-size: 0.95rem;
  opacity: 0.9;
  margin: 0;
}

.btn-primary-large {
  display: inline-block;
  background: white;
  color: #000000;
  padding: 16px 32px;
  border-radius: 12px;
  text-decoration: none;
  font-size: 1.125rem;
  font-weight: 600;
  transition: all 0.3s ease;
  border: 2px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn-primary-large:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  background: rgba(255, 255, 255, 0.95);
}

.info-section {
  background: white;
  padding: 80px 20px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  max-width: 1000px;
  margin: 0 auto;
}

.info-card {
  background: white;
  border: 2px solid #000000;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.info-card h3 {
  font-size: 1.5rem;
  color: #000000;
  margin-bottom: 24px;
  font-weight: 700;
}

.info-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.info-card li {
  padding: 12px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.2);
  color: #000000;
  font-size: 1rem;
}

.info-card li:last-child {
  border-bottom: none;
}

.info-card li::before {
  content: "✓ ";
  color: #000000;
  font-weight: bold;
  margin-right: 8px;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.125rem;
  }

  .hero-features {
    grid-template-columns: 1fr;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>
