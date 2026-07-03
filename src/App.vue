<template>
  <div id="app">
    <header class="header">
      <div class="container">
        <div class="logo">
          <span class="logo-icon">⚡</span>
          <span class="logo-text">JobFinder<span class="logo-ai">AI</span></span>
        </div>
        <nav class="nav" :class="{ open: menuOpen }">
          <RouterLink to="/" class="nav-link" @click="menuOpen = false">Jobs</RouterLink>
          <RouterLink to="/companies" class="nav-link" @click="menuOpen = false">Companies</RouterLink>
          <RouterLink to="/salaries" class="nav-link" @click="menuOpen = false">Salaries</RouterLink>
        </nav>
        <button class="btn-post">Post a Job</button>
        <button class="btn-burger" @click="menuOpen = !menuOpen" :aria-expanded="menuOpen">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>

    <RouterView />
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return { menuOpen: false }
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Inter', sans-serif;
  background: #0F172A;
  color: #F8FAFC;
  min-height: 100vh;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

.header {
  border-bottom: 1px solid #1E293B;
  padding: 16px 0;
  position: sticky;
  top: 0;
  background: rgba(15,23,42,0.95);
  backdrop-filter: blur(12px);
  z-index: 100;
}
.header .container {
  display: flex;
  align-items: center;
  gap: 32px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 1.2rem;
}
.logo-ai { color: #3B82F6; }
.nav { display: flex; gap: 8px; flex: 1; }
.nav-link {
  color: #94A3B8;
  text-decoration: none;
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s;
}
.nav-link:hover,
.nav-link.router-link-active {
  color: #F8FAFC;
  background: #1E293B;
}
.btn-post {
  background: transparent;
  border: 1px solid #1E293B;
  color: #F8FAFC;
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}
.btn-post:hover { border-color: #3B82F6; color: #3B82F6; }

.btn-burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 32px;
  height: 32px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
}
.btn-burger span {
  display: block;
  width: 100%;
  height: 2px;
  background: #F8FAFC;
  border-radius: 2px;
  transition: transform 0.2s, opacity 0.2s;
}
.btn-burger[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.btn-burger[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.btn-burger[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

@media (max-width: 640px) {
  .header .container { flex-wrap: wrap; }
  .btn-post { order: 2; }
  .btn-burger { display: flex; order: 3; }
  .nav {
    display: none;
    order: 4;
    flex-basis: 100%;
    flex-direction: column;
    gap: 4px;
    padding-top: 12px;
  }
  .nav.open { display: flex; }
  .nav-link { padding: 10px 14px; }
}
</style>
