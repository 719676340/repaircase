<template>
  <div class="search-bar">
    <el-form :inline="true" :model="formData">
      <el-form-item
        v-for="field in fields"
        :key="field.prop"
        :label="field.label"
      >
        <el-input
          v-if="field.type === 'input'"
          v-model="formData[field.prop]"
          :placeholder="`请输入${field.label}`"
          clearable
          @keyup.enter="handleSearch"
        />
        <el-select
          v-else-if="field.type === 'select'"
          v-model="formData[field.prop]"
          :placeholder="`请选择${field.label}`"
          clearable
          style="width: 200px"
        >
          <el-option
            v-for="option in field.options"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const props = defineProps({
  fields: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['search', 'reset'])

const formData = reactive({})

props.fields.forEach(field => {
  formData[field.prop] = ''
})

const handleSearch = () => {
  emit('search', { ...formData })
}

const handleReset = () => {
  props.fields.forEach(field => {
    formData[field.prop] = ''
  })
  emit('reset')
}
</script>

<style scoped>
.search-bar {
  margin-bottom: 20px;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
