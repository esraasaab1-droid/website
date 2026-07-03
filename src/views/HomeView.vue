<template>
  <div>
    <section class="hero">
      <div class="container">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          AI-Powered Job Search
        </div>
        <h1 class="hero-title">
          Find Your <span class="highlight">Dream Job</span><br />
          with the Power of AI
        </h1>
        <p class="hero-sub">
          Tell us what you're looking for and our AI will find the perfect match — no endless scrolling.
        </p>

        <div class="search-box">
          <div class="search-field">
            <span class="field-icon">🔍</span>
            <input v-model="searchQuery" type="text" placeholder="Job title, skill, or keyword..."
              class="search-input" @keyup.enter="searchJobs" />
          </div>
          <div class="search-divider"></div>
          <div class="search-field">
            <span class="field-icon">📍</span>
            <input v-model="locationQuery" type="text" placeholder="Location or Remote" class="search-input" />
          </div>
          <button class="btn-search" @click="searchJobs" :disabled="isLoading">
            <span v-if="!isLoading">Search Jobs</span>
            <span v-else class="spinner">●</span>
          </button>
        </div>

        <div class="trending">
          <span class="trending-label">Trending:</span>
          <button v-for="tag in trendingTags" :key="tag" class="tag" @click="quickSearch(tag)">{{ tag }}</button>
        </div>
      </div>
    </section>

    <section class="stats-bar">
      <div class="container stats-grid">
        <div class="stat" v-for="s in stats" :key="s.label">
          <span class="stat-num">{{ s.num }}</span>
          <span class="stat-label">{{ s.label }}</span>
        </div>
      </div>
    </section>

    <section class="results" v-if="jobs.length > 0 || isLoading || error">
      <div class="container">
        <div class="results-header" v-if="!isLoading && jobs.length > 0">
          <h2 class="results-title">
            {{ jobs.length }} Jobs Found
            <span class="results-query" v-if="lastQuery">for "{{ lastQuery }}"</span>
          </h2>
          <div class="filters">
            <button v-for="f in filters" :key="f" class="filter-btn"
              :class="{ active: activeFilter === f }" @click="activeFilter = f">{{ f }}</button>
          </div>
        </div>

        <div v-if="isLoading" class="loading-area">
          <div class="loading-card" v-for="n in 4" :key="n">
            <div class="skeleton-logo"></div>
            <div class="skeleton-lines">
              <div class="skeleton-line long"></div>
              <div class="skeleton-line medium"></div>
              <div class="skeleton-line short"></div>
            </div>
          </div>
        </div>

        <div v-else-if="error" class="error-box">
          <span class="error-icon">⚠️</span>
          <p>{{ error }}</p>
          <button @click="searchJobs" class="btn-retry">Try Again</button>
        </div>

        <div v-else class="jobs-grid">
          <JobCard v-for="(job, i) in filteredJobs" :key="i" :job="job" @save="toggleSave(i)" />
        </div>
      </div>
    </section>

    <section class="empty-state" v-if="!isLoading && jobs.length === 0 && !error">
      <div class="container">
        <div class="empty-icon">🎯</div>
        <h2>What job are you looking for?</h2>
        <p>Type a role above and let AI find opportunities tailored to you.</p>
      </div>
    </section>
  </div>
</template>

<script>
import JobCard from '../components/JobCard.vue'

export default {
  name: 'HomeView',
  components: { JobCard },
  data() {
    return {
      searchQuery: '',
      locationQuery: '',
      lastQuery: '',
      jobs: [],
      isLoading: false,
      error: null,
      activeFilter: 'All',
      filters: ['All', 'Full-time', 'Remote', 'Part-time', 'Internship'],
      trendingTags: ['Frontend Developer', 'UX Designer', 'Data Scientist', 'Product Manager', 'DevOps'],
      stats: [
        { num: '12,400+', label: 'Active Jobs' },
        { num: '3,200+', label: 'Companies' },
        { num: '98K+', label: 'Hired This Year' },
        { num: '4.8★', label: 'User Rating' },
      ]
    }
  },
  computed: {
    filteredJobs() {
      if (this.activeFilter === 'All') return this.jobs
      return this.jobs.filter(j =>
        j.type?.toLowerCase().includes(this.activeFilter.toLowerCase())
      )
    }
  },
  methods: {
    quickSearch(tag) {
      this.searchQuery = tag
      this.searchJobs()
    },
    toggleSave(index) {
      this.jobs[index].saved = !this.jobs[index].saved
    },
    async searchJobs() {
      if (!this.searchQuery.trim()) return
      this.isLoading = true
      this.error = null
      this.jobs = []
      this.lastQuery = this.searchQuery

      await new Promise(r => setTimeout(r, 1000))

      this.jobs = [
        {
          title: this.searchQuery + ' Specialist',
          company: 'TechCorp',
          location: this.locationQuery || 'Remote',
          type: 'Full-time',
          salary: '$60,000 - $80,000/yr',
          experience: '2-4 years',
          tags: ['Vue.js', 'CSS', 'Figma'],
          description: 'Join our team and work on cutting-edge products. Great culture and benefits.',
          logo: '💻',
          color: '#3B82F6'
        },
        {
          title: 'Senior ' + this.searchQuery,
          company: 'StartupX',
          location: this.locationQuery || 'Hybrid',
          type: 'Remote',
          salary: '$90,000 - $120,000/yr',
          experience: '4-6 years',
          tags: ['React', 'TypeScript', 'Node.js'],
          description: 'Fast-growing startup looking for talent. Flexible hours and equity package.',
          logo: '🚀',
          color: '#10B981'
        },
        {
          title: this.searchQuery + ' Lead',
          company: 'BigCo Inc',
          location: this.locationQuery || 'On-site',
          type: 'Full-time',
          salary: '$100,000 - $140,000/yr',
          experience: '5+ years',
          tags: ['Leadership', 'Agile', 'Strategy'],
          description: 'Lead a team of talented professionals in a dynamic environment.',
          logo: '🏢',
          color: '#8B5CF6'
        },
        {
          title: 'Junior ' + this.searchQuery,
          company: 'Agency Pro',
          location: this.locationQuery || 'Remote',
          type: 'Part-time',
          salary: '$30,000 - $45,000/yr',
          experience: '0-2 years',
          tags: ['HTML', 'CSS', 'JavaScript'],
          description: 'Perfect for fresh graduates. Mentorship and growth opportunities available.',
          logo: '🎨',
          color: '#F59E0B'
        },
        {
          title: this.searchQuery + ' Consultant',
          company: 'GlobalTech',
          location: this.locationQuery || 'Remote',
          type: 'Internship',
          salary: '$20,000 - $30,000/yr',
          experience: '0-1 years',
          tags: ['Communication', 'Research', 'Excel'],
          description: 'Great opportunity to kickstart your career with a global company.',
          logo: '🌍',
          color: '#EF4444'
        },
      ]

      this.isLoading = false
    }
  }
}
</script>

<style>
.hero { padding: 72px 0 48px; text-align: center; }
.hero-badge {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(59,130,246,0.12); border: 1px solid rgba(59,130,246,0.25);
  color: #3B82F6; padding: 6px 16px; border-radius: 100px;
  font-size: 0.8rem; font-weight: 600; margin-bottom: 24px;
}
.badge-dot { width: 6px; height: 6px; background: #3B82F6; border-radius: 50%; animation: pulse 2s infinite; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
.hero-title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800; line-height: 1.15; margin-bottom: 16px; letter-spacing: -0.02em; }
.highlight { background: linear-gradient(135deg, #3B82F6 0%, #818CF8 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.hero-sub { color: #94A3B8; font-size: 1.1rem; margin-bottom: 36px; max-width: 520px; margin-left: auto; margin-right: auto; }
.search-box { display: flex; align-items: center; background: #1E293B; border: 1px solid #334155; border-radius: 16px; padding: 6px; max-width: 720px; margin: 0 auto 20px; gap: 4px; }
.search-field { display: flex; align-items: center; gap: 10px; flex: 1; padding: 8px 12px; }
.field-icon { font-size: 1rem; }
.search-input { background: transparent; border: none; outline: none; color: #F8FAFC; font-size: 0.95rem; width: 100%; font-family: inherit; }
.search-input::placeholder { color: #94A3B8; }
.search-divider { width: 1px; height: 36px; background: #334155; }
.btn-search { background: #3B82F6; color: white; border: none; padding: 12px 28px; border-radius: 12px; font-size: 0.95rem; font-weight: 600; cursor: pointer; transition: all 0.2s; white-space: nowrap; font-family: inherit; }
.btn-search:hover:not(:disabled) { background: #2563EB; transform: translateY(-1px); }
.btn-search:disabled { opacity: 0.5; cursor: not-allowed; }
.spinner { animation: spin 1s linear infinite; display: inline-block; }
@keyframes spin { to { transform: rotate(360deg); } }
.trending { display: flex; align-items: center; gap: 8px; justify-content: center; flex-wrap: wrap; }
.trending-label { color: #94A3B8; font-size: 0.85rem; }
.tag { background: rgba(255,255,255,0.05); border: 1px solid #334155; color: #F8FAFC; padding: 5px 14px; border-radius: 100px; font-size: 0.8rem; cursor: pointer; transition: all 0.2s; font-family: inherit; }
.tag:hover { border-color: #3B82F6; color: #3B82F6; background: rgba(59,130,246,0.08); }
.stats-bar { border-top: 1px solid #1E293B; border-bottom: 1px solid #1E293B; padding: 24px 0; background: #1E293B; }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; text-align: center; }
.stat { display: flex; flex-direction: column; gap: 4px; }
.stat-num { font-size: 1.5rem; font-weight: 700; color: #3B82F6; }
.stat-label { font-size: 0.8rem; color: #94A3B8; }
.results { padding: 48px 0; }
.results-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; flex-wrap: wrap; gap: 16px; }
.results-title { font-size: 1.25rem; font-weight: 700; }
.results-query { color: #3B82F6; }
.filters { display: flex; gap: 8px; flex-wrap: wrap; }
.filter-btn { background: transparent; border: 1px solid #1E293B; color: #94A3B8; padding: 6px 16px; border-radius: 100px; font-size: 0.82rem; cursor: pointer; transition: all 0.2s; font-family: inherit; }
.filter-btn.active, .filter-btn:hover { border-color: #3B82F6; color: #3B82F6; background: rgba(59,130,246,0.08); }
.jobs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
.loading-area { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
.loading-card { background: #1E293B; border-radius: 16px; padding: 24px; display: flex; gap: 16px; animation: shimmer 1.5s infinite; }
@keyframes shimmer { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
.skeleton-logo { width: 52px; height: 52px; border-radius: 12px; background: #334155; flex-shrink: 0; }
.skeleton-lines { flex: 1; display: flex; flex-direction: column; gap: 10px; padding-top: 4px; }
.skeleton-line { background: #334155; border-radius: 6px; height: 12px; }
.skeleton-line.long { width: 80%; }
.skeleton-line.medium { width: 55%; }
.skeleton-line.short { width: 35%; }
.error-box { text-align: center; padding: 48px; color: #94A3B8; }
.error-icon { font-size: 2rem; display: block; margin-bottom: 12px; }
.btn-retry { margin-top: 16px; background: #3B82F6; color: white; border: none; padding: 10px 24px; border-radius: 8px; cursor: pointer; font-family: inherit; font-weight: 600; }
.empty-state { text-align: center; padding: 96px 24px; }
.empty-icon { font-size: 3.5rem; margin-bottom: 16px; }
.empty-state h2 { font-size: 1.5rem; margin-bottom: 8px; }
.empty-state p { color: #94A3B8; }
@media (max-width: 640px) {
  .search-box { flex-direction: column; padding: 12px; }
  .search-divider { display: none; }
  .btn-search { width: 100%; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .results-header { flex-direction: column; align-items: flex-start; }
}
</style>