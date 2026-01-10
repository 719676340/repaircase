<template>
  <el-dialog
    v-model="visible"
    :title="title"
    width="400px"
    @close="handleClose"
  >
    <div class="confirm-content">
      <el-icon class="confirm-icon" :size="48" color="#f56c6c">
        <WarningFilled />
      </el-icon>
      <p class="confirm-message">{{ message }}</p>
    </div>
    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="danger" @click="handleConfirm">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref } from 'vue'
import { WarningFilled } from '@element-plus/icons-vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: '提示'
  },
  message: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:modelValue', 'confirm'])

const visible = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const handleClose = () => {
  visible.value = false
}

const handleConfirm = () => {
  emit('confirm')
  handleClose()
}
</script>

<style scoped>
.confirm-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
}

.confirm-icon {
  margin-bottom: 16px;
}

.confirm-message {
  margin: 0;
  font-size: 16px;
  color: #1f2937;
  text-align: center;
}
</style>
