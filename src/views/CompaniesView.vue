<template>
  <section class="page">
    <div class="container">
      <h1 class="page-title">Top Companies</h1>
      <p class="page-sub">Discover the best places to work.</p>

      <div class="companies-grid">
        <div class="company-card" v-for="c in companies" :key="c.name">
          <div class="company-logo" :style="{ background: c.color + '22' }">
            <span>{{ c.logo }}</span>
          </div>
          <h3>{{ c.name }}</h3>
          <p class="company-industry">{{ c.industry }}</p>
          <div class="company-meta">
            <span>📍 {{ c.location }}</span>
            <span>👥 {{ c.size }}</span>
          </div>
          <div class="company-tags">
            <span class="ctag" v-for="t in c.tags" :key="t">{{ t }}</span>
          </div>
          <button class="btn-view" :style="{ background: c.color }">View Jobs</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'CompaniesView',
  data() {
    return {
      companies: [
        { name: 'Google', industry: 'Technology', location: 'California, USA', size: '100K+ employees', logo: '🔵', color: '#3B82F6', tags: ['AI', 'Cloud', 'Search'] },
        { name: 'Meta', industry: 'Social Media', location: 'California, USA', size: '80K+ employees', logo: '🟣', color: '#8B5CF6', tags: ['VR', 'Social', 'Ads'] },
        { name: 'Spotify', industry: 'Music & Audio', location: 'Stockholm, Sweden', size: '10K+ employees', logo: '🟢', color: '#10B981', tags: ['Music', 'Streaming', 'AI'] },
        { name: 'Airbnb', industry: 'Travel & Tech', location: 'San Francisco, USA', size: '6K+ employees', logo: '🔴', color: '#EF4444', tags: ['Travel', 'Marketplace', 'Design'] },
        { name: 'Stripe', industry: 'FinTech', location: 'Remote First', size: '8K+ employees', logo: '🟡', color: '#F59E0B', tags: ['Payments', 'API', 'Finance'] },
        { name: 'Figma', industry: 'Design Tools', location: 'San Francisco, USA', size: '1K+ employees', logo: '🎨', color: '#EC4899', tags: ['Design', 'Collaboration', 'SaaS'] },
      ]
    }
  }
}
</script>

<style scoped>
.page { padding: 60px 0; }
.page-title { font-size: 2rem; font-weight: 800; margin-bottom: 8px; color: #F8FAFC; }
.page-sub { color: #94A3B8; margin-bottom: 40px; }
.companies-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
.company-card {
  background: #1E293B;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 0.25s;
}
.company-card:hover { transform: translateY(-3px); border-color: #3B82F6; }
.company-logo { width: 56px; height: 56px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; }
.company-card h3 { font-size: 1.1rem; font-weight: 700; color: #F8FAFC; }
.company-industry { color: #94A3B8; font-size: 0.85rem; }
.company-meta { display: flex; flex-direction: column; gap: 4px; }
.company-meta span { font-size: 0.8rem; color: #94A3B8; }
.company-tags { display: flex; gap: 6px; flex-wrap: wrap; }
.ctag { font-size: 0.75rem; background: rgba(255,255,255,0.06); border: 1px solid #334155; color: #CBD5E1; padding: 3px 10px; border-radius: 6px; }
.btn-view { border: none; color: white; padding: 10px; border-radius: 10px; font-size: 0.875rem; font-weight: 600; cursor: pointer; margin-top: auto; transition: opacity 0.2s; }
.btn-view:hover { opacity: 0.85; }
</style>