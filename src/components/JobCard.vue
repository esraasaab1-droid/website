<template>
  <div class="job-card" :style="{ '--accent': job.color || '#3B82F6' }">
    <div class="card-top">
      <div class="company-logo" :style="{ background: (job.color || '#3B82F6') + '22' }">
        <span class="logo-emoji">{{ job.logo || '🏢' }}</span>
      </div>
      <div class="card-actions">
        <button class="btn-save" @click="$emit('save')" :class="{ saved: job.saved }">
          {{ job.saved ? '❤️' : '🤍' }}
        </button>
        <span class="job-type" :class="job.type?.toLowerCase().replace('-', '').replace(' ', '')">
          {{ job.type || 'Full-time' }}
        </span>
      </div>
    </div>

    <div class="card-body">
      <h3 class="job-title">{{ job.title }}</h3>
      <p class="company-name">{{ job.company }}</p>

      <div class="job-meta">
        <span class="meta-item">📍 {{ job.location }}</span>
        <span class="meta-item">💼 {{ job.experience }}</span>
        <span class="meta-item salary">💰 {{ job.salary }}</span>
      </div>

      <p class="job-desc">{{ job.description }}</p>

      <div class="tags">
        <span class="skill-tag" v-for="tag in (job.tags || []).slice(0,3)" :key="tag">
          {{ tag }}
        </span>
      </div>
    </div>

    <div class="card-footer">
      <button class="btn-apply">Apply Now →</button>
      <button class="btn-details">View Details</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'JobCard',
  props: { job: Object },
  emits: ['save']
}
</script>

<style scoped>
.job-card {
  background: #1E293B;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: all 0.25s;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.job-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: var(--accent);
  transform: scaleX(0);
  transition: transform 0.3s;
}
.job-card:hover {
  border-color: var(--accent);
  transform: translateY(-3px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.3);
}
.job-card:hover::before { transform: scaleX(1); }

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.company-logo {
  width: 52px; height: 52px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.logo-emoji { font-size: 1.5rem; }
.card-actions { display: flex; align-items: center; gap: 8px; }
.btn-save {
  background: none;
  border: none;
  font-size: 1.1rem;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  transition: transform 0.2s;
}
.btn-save:hover { transform: scale(1.2); }
.job-type {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 100px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.fulltime { background: rgba(16,185,129,0.15); color: #10B981; }
.remote { background: rgba(59,130,246,0.15); color: #3B82F6; }
.parttime { background: rgba(245,158,11,0.15); color: #F59E0B; }
.internship { background: rgba(139,92,246,0.15); color: #8B5CF6; }

.job-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #F8FAFC;
  margin-bottom: 4px;
}
.company-name {
  color: var(--accent);
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 12px;
}
.job-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 12px;
}
.meta-item {
  font-size: 0.8rem;
  color: #94A3B8;
}
.salary { color: #F8FAFC; font-weight: 600; }
.job-desc {
  font-size: 0.85rem;
  color: #94A3B8;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.skill-tag {
  font-size: 0.75rem;
  background: rgba(255,255,255,0.06);
  border: 1px solid #334155;
  color: #CBD5E1;
  padding: 4px 10px;
  border-radius: 6px;
}
.card-footer {
  display: flex;
  gap: 10px;
  margin-top: auto;
  padding-top: 4px;
}
.btn-apply {
  flex: 1;
  background: var(--accent);
  color: white;
  border: none;
  padding: 10px;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}
.btn-apply:hover { opacity: 0.9; }
.btn-details {
  background: transparent;
  border: 1px solid #334155;
  color: #94A3B8;
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}
.btn-details:hover { border-color: #475569; color: #F8FAFC; }
</style>
