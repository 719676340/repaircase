<template>
  <div class="dashboard-page">
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon" style="background: #ecfdf5;">
          <el-icon :size="32" color="#10b981"><Document /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ statistics.total_cases || 0 }}</div>
          <div class="stat-label">总维修案例数</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #ecfdf5;">
          <el-icon :size="32" color="#10b981"><Calendar /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ statistics.monthly_cases || 0 }}</div>
          <div class="stat-label">本月新增案例</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #ecfdf5;">
          <el-icon :size="32" color="#10b981"><Setting /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ statistics.total_models || 0 }}</div>
          <div class="stat-label">总机台型号数</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #ecfdf5;">
          <el-icon :size="32" color="#10b981"><Goods /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ statistics.total_brands || 0 }}</div>
          <div class="stat-label">总产品牌号数</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #ecfdf5;">
          <el-icon :size="32" color="#10b981"><Warning /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ statistics.total_defects || 0 }}</div>
          <div class="stat-label">总缺陷特征数</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #ecfdf5;">
          <el-icon :size="32" color="#10b981"><Picture /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ statistics.total_images || 0 }}</div>
          <div class="stat-label">总图片数量</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getStatistics } from '@/api/statistics'
import {
  Document,
  Calendar,
  Setting,
  Goods,
  Warning,
  Picture
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const statistics = ref({})

const loadStatistics = async () => {
  try {
    const res = await getStatistics()
    statistics.value = res.data
  } catch (error) {
    ElMessage.error('加载统计数据失败')
  }
}

onMounted(() => {
  loadStatistics()
})
</script>

<style scoped>
.dashboard-page {
  padding: 20px;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
}
</style>
