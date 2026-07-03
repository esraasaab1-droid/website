<template>
  <section class="page">
    <div class="container">
      <h1 class="page-title">Salary Explorer</h1>
      <p class="page-sub">Compare salaries across roles and industries.</p>

      <div class="salary-list">
        <div class="salary-row" v-for="s in salaries" :key="s.role">
          <div class="salary-info">
            <span class="salary-icon">{{ s.icon }}</span>
            <div>
              <h3>{{ s.role }}</h3>
              <p>{{ s.category }}</p>
            </div>
          </div>
          <div class="salary-bar-wrap">
            <div class="salary-bar" :style="{ width: s.percent + '%', background: s.color }"></div>
          </div>
          <div class="salary-range">
            <span class="salary-min">{{ s.min }}</span>
            <span class="salary-avg" :style="{ color: s.color }">avg {{ s.avg }}</span>
            <span class="salary-max">{{ s.max }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'SalariesView',
  data() {
    return {
      salaries: [
        { role: 'Frontend Developer', category: 'Engineering', icon: '💻', min: '$50K', avg: '$95K', max: '$140K', percent: 68, color: '#3B82F6' },
        { role: 'UX Designer', category: 'Design', icon: '🎨', min: '$45K', avg: '$85K', max: '$130K', percent: 60, color: '#EC4899' },
        { role: 'Data Scientist', category: 'Data & AI', icon: '📊', min: '$70K', avg: '$120K', max: '$180K', percent: 85, color: '#10B981' },
        { role: 'Product Manager', category: 'Product', icon: '🧭', min: '$80K', avg: '$130K', max: '$200K', percent: 92, color: '#8B5CF6' },
        { role: 'DevOps Engineer', category: 'Infrastructure', icon: '⚙️', min: '$75K', avg: '$115K', max: '$160K', percent: 80, color: '#F59E0B' },
        { role: 'Backend Developer', category: 'Engineering', icon: '🔧', min: '$60K', avg: '$105K', max: '$155K', percent: 74, color: '#EF4444' },
        { role: 'Mobile Developer', category: 'Engineering', icon: '📱', min: '$65K', avg: '$110K', max: '$160K', percent: 77, color: '#06B6D4' },
        { role: 'Cybersecurity Analyst', category: 'Security', icon: '🔒', min: '$70K', avg: '$118K', max: '$170K', percent: 83, color: '#84CC16' },
      ]
    }
  }
}
</script>

<style scoped>
.page { padding: 60px 0; }
.page-title { font-size: 2rem; font-weight: 800; margin-bottom: 8px; color: #F8FAFC; }
.page-sub { color: #94A3B8; margin-bottom: 40px; }
.salary-list { display: flex; flex-direction: column; gap: 12px; }
.salary-row {
  background: #1E293B;
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 20px 24px;
  display: grid;
  grid-template-columns: 220px 1fr 200px;
  align-items: center;
  gap: 24px;
  transition: all 0.2s;
}
.salary-row:hover { border-color: #475569; transform: translateX(4px); }
.salary-info { display: flex; align-items: center; gap: 14px; }
.salary-icon { font-size: 1.8rem; }
.salary-info h3 { font-size: 0.95rem; font-weight: 700; color: #F8FAFC; margin-bottom: 2px; }
.salary-info p { font-size: 0.78rem; color: #94A3B8; }
.salary-bar-wrap { background: #0F172A; border-radius: 100px; height: 8px; overflow: hidden; }
.salary-bar { height: 100%; border-radius: 100px; transition: width 0.8s ease; }
.salary-range { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.salary-min, .salary-max { font-size: 0.8rem; color: #94A3B8; }
.salary-avg { font-size: 0.875rem; font-weight: 700; }
@media (max-width: 768px) {
  .salary-row { grid-template-columns: 1fr; gap: 12px; }
}
</style>