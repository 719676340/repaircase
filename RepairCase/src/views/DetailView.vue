<template>
  <div class="min-h-screen flex flex-col bg-gray-50 py-4 px-2 pb-24">
    <!-- 返回栏 -->
    <div class="flex items-center h-12 mb-2">
      <button @click="goBack" class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition">
        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <span class="ml-2 text-lg font-bold">案例详情</span>
    </div>

    <!-- 3D建模展示区 -->
    <div class="mb-2 rounded-2xl shadow bg-white p-4 flex flex-col items-center justify-center">
      <div class="w-full h-48 bg-gray-100 rounded-xl">
        <UnfoldCanvas 
          ref="unfoldCanvasRef"
          v-if="caseDetail?.model_file_name === '2D小盒(外)' || caseDetail?.model_file_name === '2D小盒(内)'" 
          class="w-full h-full" 
          :selected-face="Number(caseDetail?.face_name)"
        />
        <ThreeCigaretteBox 
          v-else-if="caseDetail?.model_file_name === '3D小盒'" 
          class="w-full h-full" 
          :selected-face="Number(caseDetail?.face_name)"
        />
        <div v-else class="w-full h-full flex items-center justify-center text-2xl text-gray-400 font-bold">
          暂无模型
        </div>
      </div>
      <div class="flex gap-2 mt-4 w-full items-center justify-center">
        <span class="text-gray-600 text-sm mr-2 flex-shrink-0 whitespace-nowrap">模型类型</span>
        <div class="flex-1 text-center text-gray-800">{{ caseDetail?.model_file_name || '暂无' }}</div>
      </div>
    </div>

    <!-- 详情区域 -->
    <div class="bg-white rounded-2xl shadow p-4 flex flex-col gap-4 pb-6">
      <!-- 操作按钮 -->
      <div class="flex gap-4">
        <el-button type="primary" @click="handleEdit" :loading="loading">编辑</el-button>
        <el-popconfirm
          title="确定要删除这个案例吗？"
          @confirm="handleDelete"
          confirm-button-text="确定"
          cancel-button-text="取消"
        >
          <template #reference>
            <el-button 
              type="danger" 
              :loading="loading"
              :disabled="!hasPermission"
              :title="!hasPermission ? '没有删除权限' : ''"
            >删除</el-button>
          </template>
        </el-popconfirm>
      </div>
      <!-- 缺陷信息 -->
      <div class="flex flex-col gap-2">
        <div class="flex flex-col">
          <span class="text-gray-500 text-sm">产品缺陷</span>
          <span class="text-gray-800 mt-1">{{ caseDetail?.defect_description }}</span>
        </div>
      </div>

      <!-- 缺陷图片 -->
      <div class="flex flex-col gap-2">
        <span class="text-gray-500 text-sm">产品缺陷图</span>
        <div class="grid grid-cols-3 gap-2">
          <div 
            v-for="img in caseDetail?.defect_images" 
            :key="img.image_id"
            class="aspect-square rounded-lg overflow-hidden bg-gray-100"
          >
            <el-image
              :src="getImageUrl(img.file_path)"
              fit="cover"
              class="w-full h-full"
              :preview-src-list="caseDetail?.defect_images.map(i => getImageUrl(i.file_path))"
            >
              <template #error>
                <div class="w-full h-full flex items-center justify-center text-gray-400">
                  <el-icon class="text-3xl"><IepPicture /></el-icon>
                </div>
              </template>
            </el-image>
          </div>
        </div>
      </div>
      <!-- 基本信息 -->
      <div class="grid grid-cols-2 gap-4">
        <div class="flex flex-col">
          <span class="text-gray-500 text-sm">类型</span>
          <span class="text-gray-800 mt-1">{{ caseDetail?.machine_category }}</span>
        </div>
        <div class="flex flex-col">
          <span class="text-gray-500 text-sm">机台号</span>
          <span class="text-gray-800 mt-1">{{ caseDetail?.machine_number }}</span>
        </div>
        <div class="flex flex-col">
          <span class="text-gray-500 text-sm">机型</span>
          <span class="text-gray-800 mt-1">{{ caseDetail?.model_name }}</span>
        </div>
        <div class="flex flex-col">
          <span class="text-gray-500 text-sm">产品牌号</span>
          <span class="text-gray-800 mt-1">{{ caseDetail?.product_brand || '暂无' }}</span>
        </div>
        <div class="flex flex-col">
          <span class="text-gray-500 text-sm">创建时间</span>
          <span class="text-gray-800 mt-1">{{ formatDate(caseDetail?.created_at) }}</span>
        </div>
      </div>

      <!-- 缺陷信息 -->
      <div class="flex flex-col gap-2">
        <div class="flex flex-col">
          <span class="text-gray-500 text-sm">原因</span>
          <span class="text-gray-800 mt-1">{{ caseDetail?.failure_cause }}</span>
        </div>
        <div class="flex flex-col">
          <span class="text-gray-500 text-sm">造成原因</span>
          <span class="text-gray-800 mt-1">{{ caseDetail?.cause_type ? caseDetail.cause_type === 'human' ? '人为' : caseDetail.cause_type === 'machine' ? '设备' : '其他' : '暂无' }}</span>
        </div>
        <div class="flex flex-col">
          <span class="text-gray-500 text-sm">解决方法</span>
          <span class="text-gray-800 mt-1">{{ caseDetail?.solution }}</span>
        </div>
        <div class="flex flex-col">
          <span class="text-gray-500 text-sm">预防措施</span>
          <span class="text-gray-800 mt-1">{{ caseDetail?.preventive_measures || '暂无' }}</span>
        </div>
      </div>



      <!-- 维修图片 -->
      <div class="flex flex-col gap-2">
        <span class="text-gray-500 text-sm">维修过程图片</span>
        <div class="grid grid-cols-3 gap-2">
          <div 
            v-for="img in caseDetail?.repair_images" 
            :key="img.image_id"
            class="aspect-square rounded-lg overflow-hidden bg-gray-100"
          >
            <el-image
              :src="getImageUrl(img.file_path)"
              fit="cover"
              class="w-full h-full"
              :preview-src-list="caseDetail?.repair_images.map(i => getImageUrl(i.file_path))"
            >
              <template #error>
                <div class="w-full h-full flex items-center justify-center text-gray-400">
                  <el-icon class="text-3xl"><IepPicture /></el-icon>
                </div>
              </template>
            </el-image>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 修改记录 -->
    <div class="mt-4 bg-white rounded-2xl shadow p-4 flex flex-col gap-3">
      <h3 class="text-base font-bold">修改记录</h3>
      
      <!-- 加载状态 -->
      <div v-if="modificationsLoading" class="py-4 flex justify-center items-center">
        <el-icon class="is-loading text-blue-500 text-lg"><Loading /></el-icon>
        <span class="ml-2 text-sm text-gray-500">加载中...</span>
      </div>
      
      <!-- 空状态 -->
      <div v-else-if="modifications.length === 0" class="text-center py-6 text-gray-400">
        <el-icon class="text-3xl mb-1"><Document /></el-icon>
        <div class="text-sm">暂无修改记录</div>
      </div>
      
      <!-- 修改记录列表 -->
      <div v-else class="space-y-3">
        <div 
          v-for="(item, index) in modifications" 
          :key="item.modification_id"
          class="bg-gray-50 rounded-lg p-3 shadow-sm border-l-3 border-blue-400 transition-all hover:shadow-md"
        >
          <!-- 头部信息 -->
          <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
            <div class="flex items-center gap-1">
              <span class="text-xs font-medium text-blue-600">{{ item.field_name }}</span>
              <span class="text-xs text-gray-500 bg-blue-100 px-1.5 py-0.5 rounded-full">
                {{ index + 1 }}/{{ modifications.length }}
              </span>
            </div>
            <div class="text-xs text-gray-500 mt-1 sm:mt-0">
              <div>{{ formatDate(item.modified_at) }}</div>
              <div class="text-xs text-gray-400">修改人：{{ item.modified_by }}</div>
            </div>
          </div>
          
          <!-- 修改内容 -->
          <div class="space-y-1.5">
            <!-- 旧值 -->
            <div class="flex flex-col">
              <span class="text-xs text-gray-500 mb-0.5">旧值</span>
              <div class="text-xs text-red-600 bg-red-50 p-1.5 rounded border border-red-100">
                <span v-if="item.old_value" class="line-through">{{ item.old_value }}</span>
                <span v-else class="italic">无</span>
              </div>
            </div>
            
            <!-- 箭头指示 -->
            <div class="flex justify-center text-gray-400">
              <el-icon class="rotate-90 text-xs"><ArrowRight /></el-icon>
            </div>
            
            <!-- 新值 -->
            <div class="flex flex-col">
              <span class="text-xs text-gray-500 mb-0.5">新值</span>
              <div class="text-xs text-green-600 bg-green-50 p-1.5 rounded border border-green-100">
                <span v-if="item.new_value">{{ item.new_value }}</span>
                <span v-else class="italic">无</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { Picture as IepPicture, Loading, Document, ArrowRight } from '@element-plus/icons-vue'
import { useRouter, useRoute } from 'vue-router'
import UnfoldCanvas from '@/components/UnfoldCanvas.vue'
import ThreeCigaretteBox from '@/components/ThreeCigaretteBox.vue'
import { getRepairCaseDetail, deleteRepairCase, getUserInfo, getRepairCaseModifications } from '@/api/index'
import { useUserStore } from '@/stores/user'
import axios from 'axios'

const router = useRouter()
const route = useRoute()
const unfoldCanvasRef = ref()
const caseDetail = ref(null)
const loading = ref(false)
const userStore = useUserStore()
const modifications = ref([])
const modificationsLoading = ref(false)

// 计算是否有删除权限
const hasPermission = computed(() => {
  const userInfo = userStore.userInfo
  if (!userInfo) {
    return false
  }
  
  return userInfo.role === 'super_admin' || 
         (caseDetail.value?.username && caseDetail.value.username === userInfo.username)
})

// 添加获取用户信息的函数
const fetchUserInfo = async () => {
  const userInfo = userStore.userInfo
  if (!userInfo) {
    const username = localStorage.getItem('username')
    if (username) {
      try {
        await getUserInfo({ username })
      } catch (error) {
        console.error('获取用户信息失败:', error)
      }
    }
  }
}

// 处理图片路径
const getImageUrl = (path) => {
  if (!path) return ''
  return path.startsWith('http') ? path : `${axios.defaults.baseURL}${path}`
}

// 格式化日期
function formatDate(dateString) {
  if (!dateString) return '暂无'
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// 获取案例修改记录
async function fetchModifications() {
  if (!caseDetail.value?.case_id) {
    return
  }
  
  try {
    modificationsLoading.value = true
    const res = await getRepairCaseModifications({ case_id: caseDetail.value.case_id })
    if (res.data.success) {
      modifications.value = res.data.data
    } else {
      ElMessage.error(res.data?.error || '获取修改记录失败')
    }
  } catch (error) {
    console.error('获取修改记录失败:', error)
    ElMessage.error('获取修改记录失败')
  } finally {
    modificationsLoading.value = false
  }
}

// 获取案例详情
async function fetchCaseDetail() {
  try {
    const res = await getRepairCaseDetail(route.params.id)
    if (res.data.success) {
      caseDetail.value = res.data.data
      // 获取修改记录
      await fetchModifications()
    } else {
      ElMessage.error(res.data?.error || '获取案例详情失败')
    }
  } catch (error) {
    console.error('获取案例详情失败:', error)
    ElMessage.error(error.response?.data?.error || '获取案例详情失败')
  }
}

// 处理编辑
function handleEdit() {
  // 跳转到编辑页面，并传递当前案例的 ID
  router.push(`/edit/${route.params.id}`)
}

// 处理删除
async function handleDelete() {
  if (!hasPermission.value) {
    ElMessage.error('没有删除权限')
    return
  }
  
  try {
    loading.value = true
    // 修改 deleteRepairCase 调用，使用对象参数
    const res = await deleteRepairCase({ case_id: route.params.id })
    if (res.data.success) {
      ElMessage.success('删除成功')
      // 返回上一页
      router.back()
    } else {
      ElMessage.error(res.data?.error || '删除失败')
    }
  } catch (error) {
    console.error('删除失败:', error)
    ElMessage.error(error.response?.data?.error || '删除失败')
  } finally {
    loading.value = false
  }
}

function goBack() {
  router.back()
}

onMounted(async () => {
  await fetchCaseDetail()
  await fetchUserInfo()
})
</script> 