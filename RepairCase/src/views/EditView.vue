<!-- 编辑页面 -->
<template>
  <div class="min-h-screen flex flex-col bg-gray-50 py-4 px-2 pb-24">
    <!-- 返回栏 -->
    <div class="flex items-center h-12 mb-2">
      <button @click="goBack" class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition">
        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <span class="ml-2 text-lg font-bold">编辑案例</span>
    </div>

    <!-- 编辑表单区域 -->
    <div v-loading="loading" class="flex-1 flex flex-col gap-2">
      <el-form 
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
      >
        <!-- 3D模型展示区 -->
        <div class="mb-2 rounded-2xl shadow bg-white p-4 flex flex-col items-center justify-center">
          <el-form-item label="模型类型" prop="modelCategory" class="w-full">
            <el-select 
              v-model="form.modelCategory" 
              placeholder="请选择模型类型"
              class="w-full"
              @change="handleModelCategoryChange"
            >
              <el-option
                v-for="item in modelCategoryOptions"
                :key="item.label"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>

          <div class="w-full h-48 bg-gray-100 rounded-xl">
            <UnfoldCanvas 
              ref="unfoldCanvasRef"
              v-if="form.modelCategory === '2D小盒(外)' || form.modelCategory === '2D小盒(内)'" 
              class="w-full h-full" 
              :selected-face="Number(form.faceNumber) - 1"
              @face-click="handleFaceClick"
            />
            <ThreeCigaretteBox 
              v-else-if="form.modelCategory === '3D小盒'" 
              class="w-full h-full" 
            />
            <div v-else class="w-full h-full flex items-center justify-center text-2xl text-gray-400 font-bold">
              请选择模型类型
            </div>
          </div>
        </div>

        <!-- 基本信息 -->
        <div class="rounded-2xl shadow bg-white p-4">
          <el-form-item label="类型" prop="type">
            <el-select v-model="form.type" placeholder="请选择类型" class="w-full">
              <el-option
                v-for="item in typeOptions"
                :key="item.label"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="机台号" prop="machine">
            <el-select v-model="form.machine" placeholder="请选择机台号" class="w-full">
              <el-option
                v-for="i in 26"
                :key="i"
                :label="i"
                :value="i"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="机型" prop="model">
            <el-select v-model="form.model" placeholder="请选择机型" class="w-full">
              <el-option
                v-for="item in machinemodelsOptions"
                :key="item.label"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="产品牌号" prop="productBrand">
            <el-select v-model="form.productBrand" placeholder="请选择产品牌号" class="w-full">
              <el-option
                v-for="item in productBrands"
                :key="item.brand_id"
                :label="item.brand_name"
                :value="item.brand_name"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="产品缺陷" prop="defect">
            <el-select 
              v-model="form.defect" 
              placeholder="请选择或输入产品缺陷" 
              class="w-full"
              allow-create
              filterable
              default-first-option
              :reserve-keyword="false"
            >
              <el-option-group
                v-for="group in defectnamesOptions"
                :key="group.label"
                :label="group.label"
              >
                <el-option 
                  v-for="item in group.options" 
                  :key="item.value" 
                  :label="item.label" 
                  :value="item.value"
                />
              </el-option-group>
            </el-select>
          </el-form-item>
          
          <el-form-item label="原因" prop="reason">
            <el-input v-model="form.reason" type="textarea" placeholder="请输入原因" />
          </el-form-item>
          <el-form-item label="造成原因" prop="causeType">
            <el-select v-model="form.causeType" placeholder="请选择造成原因" class="w-full">
              <el-option
                v-for="item in causeTypeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="解决方法" prop="solution">
            <el-input v-model="form.solution" type="textarea" placeholder="请输入解决方法" />
          </el-form-item>
          <el-form-item label="预防措施" prop="preventiveMeasures">
            <el-input v-model="form.preventiveMeasures" type="textarea" placeholder="请输入预防措施" />
          </el-form-item>
        </div>

        <!-- 图片上传区域 -->
        <div class="rounded-2xl shadow bg-white p-4">
          <el-form-item label="缺陷图片" prop="images">
            <el-upload
              v-model:file-list="defectFileList"
              class="upload-demo"
              action="#"
              list-type="picture-card"
              :auto-upload="false"
              :on-change="handleDefectImageChange"
              :before-remove="handleBeforeRemove"
            >
              <el-icon><plus /></el-icon>
            </el-upload>
          </el-form-item>

          <el-form-item label="修复图片" prop="repairImages">
            <el-upload
              v-model:file-list="repairFileList"
              class="upload-demo"
              action="#"
              list-type="picture-card"
              :auto-upload="false"
              :on-change="handleRepairImageChange"
              :before-remove="handleBeforeRemove"
            >
              <el-icon><plus /></el-icon>
            </el-upload>
          </el-form-item>
        </div>
        <!-- 提交按钮 -->
        <div class="flex gap-4 justify-center mt-4">
          <el-button type="primary" @click="handleSubmit" :loading="submitting">
            保存修改
          </el-button>
          <el-button @click="goBack">取消</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import UnfoldCanvas from '@/components/UnfoldCanvas.vue'
import ThreeCigaretteBox from '@/components/ThreeCigaretteBox.vue'
import { getRepairCaseDetail, getmachinemodels, getalldefectnames, getProductBrands } from '@/api/index'
import axios from 'axios'
import Compressor from 'compressorjs'

const router = useRouter()
const route = useRoute()
const formRef = ref(null)
const unfoldCanvasRef = ref(null)
const loading = ref(false)
const submitting = ref(false)

// 表单数据
const form = ref({
  type: '',
  machine: '',
  model: '',
  productBrand: '',
  defect: '',
  reason: '',
  causeType: '',
  solution: '',
  preventiveMeasures: '',
  images: [],
  repairImages: [],
  modelCategory: '',
  faceNumber: ''
})

// 文件列表
const defectFileList = ref([])
const repairFileList = ref([])

// 选项数据
const machinemodels = ref([])
const alldefectnames = ref([])
const productBrands = ref([]) // 产品牌号列表
const modelCategory = ref('')

// 造成原因选项
const causeTypeOptions = [{
  label: '人为',
  value: 'human'
},{
  label: '设备',
  value: 'machine'
},{
  label: '其他',
  value: 'other'
}]

const CategoryOptions = [{
    label: '卷接',
    value: [{
      label: '2D烟支',
      value: '2D烟支'
    },{
      label: '3D烟支',
      value: '3D烟支'
    }]
  },
  {
    label: '包装',
    value: [{
      label: '2D小盒(外)',
      value: '2D小盒(外)'
    },{
      label: '2D小盒(内)',
      value: '2D小盒(内)'
    },{
      label: '3D小盒',
      value: '3D小盒'
    }]
  }
]

const typeOptions = [{
  label: '卷接',
  value: '卷接'
},{
  label: '包装',
  value: '包装'
}]

// 机型列表选项
const machinemodelsOptions = computed(() => {
  var arr = machinemodels.value.filter(item => {
    return item.category === form.value.type
  })
  return arr?.map(item => {
    return {
      label: item.model_name,
      value: item.model_name
    }
  })
})

// 模型类型列表
const modelCategoryOptions = computed(() => {
  return CategoryOptions.find(item => item.label === form.value.type)?.value || []
})


// 缺陷名称列表
const defectnamesOptions = computed(() => {
  // 先按类型筛选
  var arr = alldefectnames.value.filter(item => {
    return item.category === form.value.type
  })
  
  // 按product_part分组
  const groupMap = new Map()
  arr.forEach(item => {
    const part = item.product_part || '其他'
    if (!groupMap.has(part)) {
      groupMap.set(part, [])
    }
    groupMap.get(part).push(item)
  })
  
  // 处理每组数据
  const result = []
  groupMap.forEach((items, part) => {
    // 组内按defect_name去重，保留权重最高的记录
    const uniqueMap = new Map()
    items.forEach(item => {
      if (!uniqueMap.has(item.defect_name) || uniqueMap.get(item.defect_name).weight < item.weight) {
        uniqueMap.set(item.defect_name, item)
      }
    })
    
    // 转换为选项格式
    const options = Array.from(uniqueMap.values()).map(item => {
      return {
        label: item.defect_name,
        value: item.defect_name,
        weight: item.weight
      }
    })
    
    // 组内按权重降序排序
    options.sort((a, b) => b.weight - a.weight)
    
    // 添加到结果
    result.push({
      label: part,
      options: options
    })
  })
  
  // 按组名排序
  result.sort((a, b) => a.label.localeCompare(b.label))
  
  return result
})

// 表单验证规则
const rules = {
  type: [{ required: true, message: '请选择类型', trigger: 'change' }],
  machine: [{ required: true, message: '请选择机台号', trigger: 'change' }],
  model: [{ required: true, message: '请选择机型', trigger: 'change' }],
  productBrand: [{ required: true, message: '请输入产品牌号', trigger: 'blur' }],
  defect: [{ required: true, message: '请输入产品缺陷', trigger: 'blur' }],
  reason: [{ required: true, message: '请输入原因', trigger: 'blur' }],
  causeType: [{ required: true, message: '请选择造成原因', trigger: 'change' }],
  solution: [{ required: true, message: '请输入解决方法', trigger: 'blur' }],
  preventiveMeasures: [{ required: true, message: '请输入预防措施', trigger: 'blur' }],
  images: [{ type: 'array', required: true, message: '请上传产品缺陷图', trigger: 'change' }]
}

// 获取机型列表
async function fetchMachineModels() {
  try {
    const res = await getmachinemodels()
    if (res.data.success) {
      machinemodels.value = res.data.data
    }
  } catch (error) {
    console.error('获取机型列表失败:', error)
    ElMessage.error('获取机型列表失败')
  }
}

// 获取型号列表
async function fetchModelOptions() {
  // 实际项目中应该调用后端 API
  modelOptions.value = [
    { label: '型号1', value: '型号1' },
    { label: '型号2', value: '型号2' }
  ]
}

// 获取缺陷名称列表
async function fetchDefectNames() {
  try {
    const res = await getalldefectnames()
    if (res.data.success) {
      alldefectnames.value = res.data.data
    }
  } catch (error) {
    console.error('获取缺陷名称列表失败:', error)
    ElMessage.error('获取缺陷名称列表失败')
  }
}

// 获取产品牌号列表
async function fetchProductBrands() {
  try {
    const res = await getProductBrands()
    if (res.data.success) {
      productBrands.value = res.data.data
    }
  } catch (error) {
    console.error('获取产品牌号列表失败:', error)
    ElMessage.error('获取产品牌号列表失败')
  }
}

// 获取案例详情
async function fetchCaseDetail() {
  try {
    loading.value = true
    const res = await getRepairCaseDetail(route.params.id)
    if (res.data.success) {
      const detail = res.data.data
      console.log('获取案例详情:', detail)
      // 填充表单数据
        form.value = {
          type: detail.machine_category,
          machine: detail.machine_number,
          model: detail.model_name,
          productBrand: detail.product_brand || '',
          defect: detail.defect_description,
          reason: detail.failure_cause,
          causeType: detail.cause_type || '',
          solution: detail.solution,
          preventiveMeasures: detail.preventive_measures || '',
          images: detail.defect_images || [],
          repairImages: detail.repair_images || [],
          modelCategory: detail.model_file_name,
          faceNumber: detail.face_name
        }

      // 填充图片列表
      defectFileList.value = (detail.defect_images || []).map((img, index) => ({
        name: `缺陷图片${index + 1}`,
        url: getImageUrl(img.file_path),
        status: 'success'
      }))
      repairFileList.value = (detail.repair_images || []).map((img, index) => ({
        name: `修复图片${index + 1}`,
        url: getImageUrl(img.file_path),
        status: 'success'
      }))

      // 更新模型选中面
      if (unfoldCanvasRef.value && detail.face_name) {
        unfoldCanvasRef.value.selectFace(Number(detail.face_name) - 1)
      }
    }
  } catch (error) {
    console.error('获取案例详情失败:', error)
    ElMessage.error('获取案例详情失败')
  } finally {
    loading.value = false
  }
}

// 压缩图片
function compressImage(file) {
  return new Promise((resolve, reject) => {
    new Compressor(file, {
      quality: 0.6,
      maxWidth: 1920,
      maxHeight: 1920,
      success(result) {
        resolve(result)
      },
      error(err) {
        reject(err)
      }
    })
  })
}

// 处理缺陷图片变化
async function handleDefectImageChange(file) {
  if (file.status === 'ready') {
    try {
      // 检查文件类型
      if (!file.raw.type.startsWith('image/')) {
        ElMessage.error('只能上传图片文件')
        return false
      }
      // 压缩图片
      const compressedFile = await compressImage(file.raw)
      file.url = URL.createObjectURL(compressedFile)
      form.value.images.push(compressedFile)
    } catch (error) {
      console.error('处理图片失败:', error)
      ElMessage.error('处理图片失败')
      return false
    }
  }
}

// 处理修复图片变化
async function handleRepairImageChange(file) {
  if (file.status === 'ready') {
    try {
      // 检查文件类型
      if (!file.raw.type.startsWith('image/')) {
        ElMessage.error('只能上传图片文件')
        return false
      }
      // 压缩图片
      const compressedFile = await compressImage(file.raw)
      file.url = URL.createObjectURL(compressedFile)
      form.value.repairImages.push(compressedFile)
    } catch (error) {
      console.error('处理图片失败:', error)
      ElMessage.error('处理图片失败')
      return false
    }
  }
}

// 处理删除图片前的操作
function handleBeforeRemove(file) {
  const isDefect = defectFileList.value.includes(file)
  const fileList = isDefect ? form.value.images : form.value.repairImages
  const index = fileList.findIndex(f => f === file.raw)
  if (index > -1) {
    fileList.splice(index, 1)
  }
  return true
}

// 处理机型变化
function handleMachineChange() {
  form.value.model = ''
  fetchModelOptions()
}

// 处理型号变化
function handleModelChange() {
  // 可以添加相关逻辑
}

// 处理模型类型变化
function handleModelCategoryChange() {
  form.value.faceNumber = ''
  if (unfoldCanvasRef.value) {
    unfoldCanvasRef.value.clearSelection()
  }
}

// 处理面点击
function handleFaceClick(faceNumber) {
  form.value.faceNumber = faceNumber
}

// 处理提交
async function handleSubmit() {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    submitting.value = true

    // 准备表单数据
    const formData = new FormData()
    formData.append('case_id', route.params.id)
    formData.append('type', form.value.type)
    formData.append('machine', form.value.machine)
    formData.append('model', form.value.model)
    formData.append('productBrand', form.value.productBrand)
    formData.append('defect', form.value.defect)
    formData.append('reason', form.value.reason)
    formData.append('causeType', form.value.causeType)
    formData.append('solution', form.value.solution)
    formData.append('preventiveMeasures', form.value.preventiveMeasures)
    formData.append('modelCategory', form.value.modelCategory)
    if (form.value.faceNumber !== null) {
      formData.append('faceNumber', form.value.faceNumber)
    }

    // 添加图片
    form.value.images.forEach((file, index) => {
      if (file instanceof File) {
        formData.append(`images`, file)
      }
    })
    form.value.repairImages.forEach((file, index) => {
      if (file instanceof File) {
        formData.append(`repairImages`, file)
      }
    })

    // 调用更新 API
    const res = await axios.post('/api/repair-case/update', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })

    if (res.data.success) {
      ElMessage.success('保存成功')
      router.back()
    } else {
      ElMessage.error(res.data?.error || '保存失败')
    }
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error(error.response?.data?.error || '保存失败')
  } finally {
    submitting.value = false
  }
}

function goBack() {
  router.back()
}
const getImageUrl = (path) => {
  if (!path) return ''
  return path.startsWith('http') ? path : `${axios.defaults.baseURL}${path}`
}
// 初始化
onMounted(async () => {
  await Promise.all([
    fetchMachineModels(),
    fetchDefectNames(),
    fetchProductBrands(),
    fetchCaseDetail()
  ])
})

// 监听类型变化
// watch(() => form.value.type, (newType) => {
//   // 当类型改变时，重置模型类型
//   form.value.modelCategory = ''
// })
</script>

<style scoped>
.upload-demo :deep(.el-upload--picture-card) {
  --el-upload-picture-card-size: 100px;
}

.upload-demo :deep(.el-upload-list--picture-card .el-upload-list__item) {
  --el-upload-list-picture-card-size: 100px;
}
</style> 