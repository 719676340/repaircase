<template>
  <div class="min-h-screen flex flex-col bg-gray-50 py-4 px-2">
    <!-- 返回栏 -->
    <div class="flex items-center h-12 mb-2">
      <button @click="goBack" class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition">
        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <span class="ml-2 text-lg font-bold">新增</span>
    </div>
    <!-- 3D建模展示区 -->
    <div class="mb-2 rounded-2xl shadow bg-white p-4 flex flex-col items-center justify-center">
      <div class="w-full h-48 bg-gray-100 rounded-xl">
        <UnfoldCanvas 
          ref="unfoldCanvasRef"
          v-if="modelCategory === '2D小盒(外)' || modelCategory === '2D小盒(内)'" 
          class="w-full h-full" 
          @face-click="handleFaceClick" 
        />
        <ThreeCigaretteBox 
          v-if="modelCategory === '3D小盒'" 
          class="w-full h-full" 
          ref="threeCigaretteBoxRef"
          @face-click="handleFaceClick" 
        />
        <div v-if="!modelCategory" class="w-full h-full flex items-center justify-center text-2xl text-gray-400 font-bold">
          请选择模型类型
        </div>
      </div>
      <div class="flex gap-2 mt-4 w-full items-center justify-center">
        <span class="text-gray-600 text-sm mr-2 flex-shrink-0 whitespace-nowrap">模型类型</span>
        <el-select 
          v-model="modelCategory" 
          placeholder="请选择模型类型" 
          class="w-full"
          @change="onModelCategorySelect"
        >
          <el-option
            v-for="item in modelCategoryOptions"
            :key="item.label"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
    </div>
    <!-- 表单区域 -->
    <el-form :model="form" :rules="rules" ref="formRef" label-width="80px" class="bg-white rounded-2xl shadow p-4 flex flex-col gap-4 pb-24">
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
        <el-select v-model="form.defect" placeholder="请选择或输入产品缺陷" class="w-full" allow-create filterable default-first-option :reserve-keyword="false">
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
      <el-form-item label="产品缺陷图" prop="images">
        <el-upload
          class="w-full"
          action="#"
          list-type="picture-card"
          :limit="3"
          :on-exceed="handleExceed"
          :file-list="fileList"
          :auto-upload="false"
          :on-remove="handleRemove"
          :on-change="handleChange"
          :before-upload="beforeUpload"
          accept="image/jpeg,image/png,image/gif,image/jpg,image/webp"
        >
          <i class="el-icon-plus"></i>
        </el-upload>
      </el-form-item>
      <el-form-item label="维修过程图片" prop="repairImages">
        <el-upload
          class="w-full"
          action="#"
          list-type="picture-card"
          :limit="3"
          :on-exceed="handleExceed"
          :file-list="repairFileList"
          :auto-upload="false"
          :on-remove="handleRepairRemove"
          :on-change="handleRepairChange"
          :before-upload="beforeUpload"
          accept="image/jpeg,image/png,image/gif,image/jpg,image/webp"
        >
          <i class="el-icon-plus"></i>
        </el-upload>
      </el-form-item>
      <div class="flex gap-4 mt-4">
        <el-button class="flex-1" type="primary" @click="onSave">保存</el-button>
        <el-button class="flex-1" type="success" @click="onSubmit">提交</el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { House as IepHouse, CirclePlus as IepCirclePlus, User as IepUser } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import UnfoldCanvas from '@/components/UnfoldCanvas.vue'
import ThreeCigaretteBox from '@/components/ThreeCigaretteBox.vue'
import {getmachinemodels,getalldefectnames,submitRepairCase,getProductBrands} from '@/api/index'
import Compressor from 'compressorjs'

const router = useRouter()
const formRef = ref()
const unfoldCanvasRef = ref()  // 新增：UnfoldCanvas 组件引用
const threeCigaretteBoxRef = ref()  // 新增：ThreeCigaretteBox 组件引用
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
const fileList = ref([])
const repairFileList = ref([])
const modelCategory = ref('')
const productBrands = ref([]) // 产品牌号列表
const CategoryOptions= [{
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

const typeOptions=[{
  label: '卷接',
  value: '卷接'
},{
  label: '包装',
  value: '包装'
}]

// 造成原因选项
const causeTypeOptions=[{
  label: '人为',
  value: 'human'
},{
  label: '设备',
  value: 'machine'
},{
  label: '其他',
  value: 'other'
}]

// 机型列表
const machinemodels=ref([])
var machinemodelsOptions = computed(() => {
  var arr=machinemodels.value.filter(item => {
    return item.category===form.value.type
  })
  return arr?.map(item => {
    return {
      label: item.model_name,
      value: item.model_name
    }
  })
})
// 模型类型列表 3D小盒 2D小盒 3D烟支 2D烟支
var modelCategoryOptions = computed(() => {
  modelCategory.value=''
  return CategoryOptions.find(item => item.label === form.value.type)?.value || []
})
// 所有缺陷列表
var alldefectnames=ref([])
var defectnamesOptions = computed(() => {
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

function handleExceed(files, fileList) {
  ElMessage.warning('最多只能上传3张图片')
}

// 添加文件类型验证函数
function beforeUpload(file) {
  const isImage = /^image\/(jpeg|png|gif|jpg|webp)$/.test(file.type)
  if (!isImage) {
    ElMessage.error('只能上传图片文件！')
    return false
  }
  
  const maxSize = 10 * 1024 * 1024 // 10MB
  if (file.size > maxSize) {
    ElMessage.warning('图片大小超过10MB，将自动压缩')
  }
  
  return true
}

function handleRemove(file, fileListArr) {
  form.value.images = fileListArr.map(f => f)
}
// 添加压缩图片的函数
function compressImage(file) {
  return new Promise((resolve, reject) => {
    new Compressor(file, {
      quality: 0.8, // 压缩质量，范围0-1
      maxWidth: 1920, // 最大宽度
      maxHeight: 1920, // 最大高度
      convertSize: 1000000, // 如果图片大于1MB，会被转换成JPEG
      success(result) {
        // 创建新的文件对象，保持原始文件名
        const compressedFile = new File([result], file.name, {
          type: result.type,
        })
        resolve(compressedFile)
      },
      error(err) {
        ElMessage.error('图片压缩失败')
        reject(err)
      },
    })
  })
}

// 修改文件上传处理函数
async function handleChange(file, fileListArr) {
  try {
    // 如果是新添加的文件，进行压缩
    if (file.status === 'ready') {
      const compressedFile = await compressImage(file.raw)
      // 更新文件列表中的文件
      const index = fileListArr.indexOf(file)
      if (index !== -1) {
        fileListArr[index] = {
          ...file,
          raw: compressedFile,
          size: compressedFile.size,
        }
      }
    }
    form.value.images = fileListArr.map(f => f)
  } catch (error) {
    console.error('处理图片失败:', error)
  }
}

function handleRepairRemove(file, fileListArr) {
  form.value.repairImages = fileListArr.map(f => f)
}

async function handleRepairChange(file, fileListArr) {
  try {
    // 如果是新添加的文件，进行压缩
    if (file.status === 'ready') {
      const compressedFile = await compressImage(file.raw)
      // 更新文件列表中的文件
      const index = fileListArr.indexOf(file)
      if (index !== -1) {
        fileListArr[index] = {
          ...file,
          raw: compressedFile,
          size: compressedFile.size,
        }
      }
    }
    form.value.repairImages = fileListArr.map(f => f)
  } catch (error) {
    console.error('处理图片失败:', error)
  }
}
const STORAGE_KEY = 'repair_case_draft'

// 保存表单到本地存储
function saveFormToLocalStorage() {
  const formData = {
    ...form.value,
    // 不保存文件对象，因为它们不能被序列化
    images: [],
    repairImages: []
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData))
}

// 从本地存储恢复表单
function restoreFormFromLocalStorage() {
  const savedData = localStorage.getItem(STORAGE_KEY)
  if (savedData) {
    try {
      const parsedData = JSON.parse(savedData)
      // 恢复除了文件以外的所有字段
      Object.keys(parsedData).forEach(key => {
        if (key !== 'images' && key !== 'repairImages') {
          form.value[key] = parsedData[key]
        }
      })
      // 如果有模型类别，也恢复它
      if (parsedData.modelCategory) {
        modelCategory.value = parsedData.modelCategory
      }
    } catch (error) {
      console.error('恢复表单数据失败:', error)
    }
  }
}

// 清除本地存储的表单数据
function clearLocalStorageForm() {
  localStorage.removeItem(STORAGE_KEY)
}

async function onSave() {
  formRef.value.validate(async valid => {
    if (valid) {
      saveFormToLocalStorage()
      ElMessage.success('保存成功')
    }
  })
}

async function onSubmit() {
  formRef.value.validate(async valid => {
    if (valid) {
      try {
        const res = await submitRepairCase(form.value)
        if (res.data.success) {
          ElMessage.success('提交成功')
          // 提交成功后清除本地存储
          clearLocalStorageForm()
          setTimeout(() => {
            router.push('/')
          }, 2000) // 2秒后跳转
        } else {
          ElMessage.error(res.data.error || '提交失败')
        }
      } catch (error) {
        console.error('提交失败:', error)
        ElMessage.error(error.response?.data?.error || '提交失败')
      }
    }
  })
}

function onModelTypeSelect(val) {
  modelType.value = val
}
function onModelCategorySelect(val) {
  modelCategory.value = val
  form.value.modelCategory = val
}

function handleFaceClick(faceNumber) {
  console.log('点击的面编号:', faceNumber)
  form.value.faceNumber = faceNumber
}

// 新增：清除选中的面
function clearSelectedFace() {
  form.value.faceNumber = null
  unfoldCanvasRef.value?.clearSelection()
  threeCigaretteBoxRef.value?.clearSelection()
}

// 修改：在重置表单时也清除选中的面
function resetForm() {
  formRef.value?.resetFields()
  clearSelectedFace()
}

function goBack() {
  router.back()
}
async function get_machinemodels(){
  try{
    let res=await getmachinemodels()
    if(res.data.success){
      machinemodels.value=res.data.data
    }else{
      ElMessage.error(res.data?.message || '获取机型列表失败')
    }
  } catch (error) {
    console.error('获取机型列表失败:', error)
    ElMessage.error(error.response?.data?.message || '获取机型列表失败')
  }
}
async function get_alldefectnames(){
  try{
    let res=await getalldefectnames()
    if(res.data.success){
      alldefectnames.value=res.data.data
    }else{
      ElMessage.error(res.data?.message || '获取产品缺陷列表失败')
    }
  } catch (error) {
    console.error('获取产品缺陷列表失败:', error)
    ElMessage.error(error.response?.data?.message || '获取产品缺陷列表失败')
  }
}

// 获取产品牌号列表
async function get_productBrands(){
  try{
    let res=await getProductBrands()
    if(res.data.success){
      productBrands.value=res.data.data
    }else{
      ElMessage.error(res.data?.message || '获取产品牌号列表失败')
    }
  } catch (error) {
    console.error('获取产品牌号列表失败:', error)
    ElMessage.error(error.response?.data?.message || '获取产品牌号列表失败')
  }
}
// 监听表单变化，自动保存到本地存储
watch(() => form.value, () => {
  saveFormToLocalStorage()
}, { deep: true })

onMounted(()=>{
  get_machinemodels()
  get_alldefectnames()
  get_productBrands()
  // 组件挂载时恢复表单数据
  restoreFormFromLocalStorage()
})

// 监听类型变化
watch(() => form.value.type, (newType) => {
  // 当类型改变时，重置模型类型
  modelCategory.value = ''
  form.value.modelCategory = ''
})
</script>