<template>
  <el-image
    :src="src"
    :preview-src-list="previewSrcList"
    :initial-index="initialIndex"
    fit="cover"
    style="width: 100px; height: 100px; border-radius: 4px;"
  >
    <template #error>
      <div class="image-error">
        <el-icon :size="32"><Picture /></el-icon>
      </div>
    </template>
  </el-image>
</template>

<script setup>
import { Picture } from '@element-plus/icons-vue'

defineProps({
  src: {
    type: String,
    required: true
  },
  previewSrcList: {
    type: Array,
    default: () => []
  },
  initialIndex: {
    type: Number,
    default: 0
  }
})
</script>

<style scoped>
.image-error {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  background: #f5f7fa;
  color: #909399;
}
</style>
