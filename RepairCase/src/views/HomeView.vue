<template>
  <div class="min-h-screen flex flex-col" style="background: linear-gradient(to bottom, #fff 0%, #84b489 100%);">
    <!-- 主内容区域 -->
    <main class="flex-1 pb-20 px-2 pt-4 flex flex-col">
      <div class="flex-1 rounded-2xl bg-white/60 backdrop-blur-md p-1">
        <div class="home-page">
          <!-- 搜索栏 -->
          <div class="mb-4 p-4 pb-0 rounded-2xl shadow-lg bg-white/90 flex flex-col gap-2">
            <div class="flex items-center gap-2">
              <el-autocomplete
                v-model="search"
                :fetch-suggestions="querySearch"
                placeholder="标题搜索"
                clearable
                size="large"
                class="rounded-xl flex-1"
                @select="handleSearchSelect"
                @keyup.enter="onSearch"
              />
              <template v-if="search.trim()">
                <el-button class="rounded-xl" type="danger" size="large" @click="onSearch" style="min-width:60px;">搜索</el-button>
              </template>
            </div>
            <div class="flex gap-2 justify-between ">
                <div class="flex gap-2">
                  <el-select 
                    v-model="modelType" 
                    placeholder="请选择类型" 
                    class="flex-1 min-w-[80px]"
                    size="small"
                  >
                    <el-option
                      v-for="item in typeOptions"
                      :key="item.label"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                  <el-select 
                    v-model="modelCategory" 
                    placeholder="请选择模型类型" 
                    class="flex-1 min-w-[120px]"
                    size="small"
                  >
                    <el-option
                      v-for="item in modelCategoryOptions"
                      :key="item.label"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </div>
              <div class="flex mb-4 items-center">
                <div class="ml-auto flex items-center gap-1">
                  <img
                    :src="displayType === 'box' ? '/src/assets/列表框.png' : '/src/assets/列表条.png'"
                    alt="切换显示"
                    class="w-6 h-6 cursor-pointer"
                    @click="toggleDisplayType"
                  />
                  <el-button class="rounded-xl" size="small" @click="filterDrawer = true">筛选</el-button>
                </div>
              </div>
            </div>
            
            <!-- 筛选条件标签显示 -->
            <div class="flex flex-wrap gap-2 mt-2">
              <!-- 遍历显示所有激活的筛选条件标签 -->
              <el-tag
                v-for="tag in activeFilterTags"
                :key="tag.key"
                closable
                @close="removeFilterTag(tag.key)"
                size="small"
                effect="light"
              >
                {{ tag.label }}: {{ tag.value }}
              </el-tag>
              
              <!-- 清除全部筛选按钮 -->
              <el-button
                v-if="activeFilterTags.length > 0"
                type="text"
                size="small"
                @click="onClearFilter"
                class="text-gray-500"
              >
                清除全部
              </el-button>
            </div>
          </div>

          <!-- 3D建模展示区 -->
          <div class="mb-4 rounded-2xl shadow-lg bg-white/90">
            <div class="h-48 bg-white/60 rounded-2xl">
              <UnfoldCanvas 
                ref="unfoldCanvasRef"
                v-if="modelCategory === '2D小盒(外)' || modelCategory === '2D小盒(内)'" 
                class="w-full h-full" 
                @face-click="handleFaceClick" 
                :selected-face="selectedFaceNumber"
              />
              <ThreeCigaretteBox 
                  v-else-if="modelCategory === '3D小盒'" 
                  ref="threeCigaretteBoxRef"
                  class="w-full h-full" 
                  @face-click="handleFaceClick"
                  :selected-face="selectedFaceNumber"
                />
              <div 
                v-else 
                class="w-full h-full flex items-center justify-center text-2xl text-gray-400 font-bold"
              >
                请选择模型类型
              </div>
            </div>
          </div>

          <!-- 轮播图区域 -->
          <div 
            @click="toggleExpand"
            class="mb-4 rounded-2xl shadow-lg relative transition-all duration-300 cursor-pointer overflow-hidden"
            :class="isExpanded ? 'bg-white/90' : 'bg-gray-200 flex items-center justify-center'"
            :style="isExpanded ? '' : 'height: 30px;'"
          >
            <!-- 添加展开/收缩图标和文字 -->
            <div 
              class="absolute top-2 right-2 z-20 flex items-center gap-1"
              :class="isExpanded ? 'bg-black/50 text-white px-3 py-1 rounded-lg' : ''"
            >
              <el-icon>
                <Fold v-if="isExpanded" />
                <Expand v-else />
              </el-icon>
              <span class="text-xs">{{ isExpanded ? '收缩' : '展开' }}</span>
            </div>
            
            <!-- 修改轮播图显示逻辑 -->
            <!-- 确保左右按钮一直显示 -->
            <el-carousel 
              v-show="isExpanded"
              :height="'calc(100vh - 200px)'" 
              indicator-position="none" 
              class="rounded-xl overflow-hidden transition-all duration-300"
              v-loading="loading"
              :initial-index="0"
              @change="handleCarouselChange"
              arrow="always"
            >
              <el-carousel-item 
                v-for="item in defectCases" 
                :key="item.case_id"
                @click.stop="goDetail(item.case_id)"
                class="cursor-pointer"
              >
                <div class="h-full flex flex-col">
                  <div class="absolute top-0 left-0 right-0 bg-black/50 text-white px-4 py-2 z-10">
                    <div class="flex items-center justify-between">
                      <div class="text-sm truncate flex-1">{{ item.title }}</div>
                      <div class="text-xs opacity-75 truncate ml-2 flex-shrink-0">
                        {{ item.machine_category }} | {{ item.model_name }} | 机台{{ item.machine_number }}
                      </div>
                    </div>
                  </div>
                  <div class="flex-1 flex items-center justify-center bg-gray-100">
                    <el-image
                      :src="getImageUrl(item.main_image_path)"
                      fit="contain"
                      class="h-full w-full object-contain"
                      :preview-src-list="[getImageUrl(item.main_image_path)]"
                    >
                      <template #error>
                        <div class="h-full w-full flex items-center justify-center text-gray-400">
                          <el-icon class="mr-2"><IepPicture /></el-icon>
                          图片加载失败
                        </div>
                      </template>
                    </el-image>
                  </div>
                </div>
              </el-carousel-item>
              <template v-if="defectCases.length === 0">
                <el-carousel-item>
                  <div class="h-full flex items-center justify-center text-gray-400 text-lg">
                    <template v-if="loading">
                      <el-icon class="mr-2"><IepLoading /></el-icon>
                      加载中...
                    </template>
                    <template v-else>
                      <el-icon class="mr-2"><IepInfoFilled /></el-icon>
                      暂无数据
                    </template>
                  </div>
                </el-carousel-item>
              </template>
            </el-carousel>
          </div>

          <!-- 内容展示区 -->
          <div v-if="displayType === 'bar'" class="flex flex-col gap-4 mt-2">
            <div v-for="item in defectCases" :key="item.case_id" class="flex items-center rounded-2xl bg-white/90 shadow p-4 cursor-pointer hover:bg-gray-100 transition h-32" @click="goDetail(item.case_id)">
              <div class="h-full w-1/3 rounded-xl bg-gray-200 flex-shrink-0 flex items-center justify-center mr-4">
                <img :src="getImageUrl(item.main_image_path)" alt="" class="h-full w-full object-cover rounded-lg" />
              </div>
              <div class="flex-1 h-full flex flex-col justify-center">
                <div class="font-bold text-lg text-gray-800 line-clamp-1">{{ item.defect_description }}</div>
                <div class="text-sm text-gray-500 mt-2 line-clamp-2">{{ item.failure_cause }}</div>
              </div>
            </div>
          </div>
          <div v-else class="grid grid-cols-2 gap-3 mt-2">
            <div v-for="item in defectCases" :key="item.case_id" class="rounded-2xl bg-white/90 shadow p-3 flex flex-col cursor-pointer hover:bg-gray-100 transition" @click="goDetail(item.case_id)">
              <div class="w-full h-[25vh] rounded-xl bg-gray-200 flex items-center justify-center mb-2">
                <img :src="getImageUrl(item.main_image_path)" alt="" class="h-full w-full object-cover rounded-lg" />
              </div>
              <div class="flex-1">
                <div class="font-bold text-base text-gray-800 line-clamp-1">{{ item.defect_description }}</div>
                <div class="text-xs text-gray-500 mt-1 line-clamp-2">{{ item.failure_cause }}</div>
              </div>
            </div>
          </div>
          <!-- 在内容展示区域底部添加加载状态 -->
          <div v-if="loading || noMore" class="py-4 text-center text-gray-500 text-sm">
            <template v-if="loading">
              <el-icon class="animate-spin mr-1"><IepLoading /></el-icon>
              加载中...
            </template>
            <template v-else>
              <span>{{ defectCases.length > 0 ? '没有更多数据了' : '暂无数据' }}</span>
            </template>
          </div>
        </div>
      </div>
    </main>

    <el-drawer
      v-model="filterDrawer"
      direction="btt"
      size="40%"
      :with-header="false"
      custom-class="filter-drawer"
    >
      <div class="p-4 flex flex-col gap-4 pb-20">
        <div>
          <label class="block mb-1 text-gray-700">类型</label>
          <el-select v-model="filterType" placeholder="请选择类型" class="w-full">
            <el-option
              v-for="item in typeOptions"
              :key="item.label"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
        <div>
          <label class="block mb-1 text-gray-700">机台号</label>
          <el-select v-model="filterMachine" placeholder="请选择机台号" class="w-full">
            <el-option
              v-for="i in 26"
              :key="i"
              :label="i"
              :value="i"
            />
          </el-select>
        </div>
        <div>
          <label class="block mb-1 text-gray-700">产品牌号</label>
          <el-select v-model="filterProductBrand" placeholder="请选择产品牌号" class="w-full">
            <el-option
              v-for="brand in productBrands"
              :key="brand"
              :label="brand.brand_name"
              :value="brand.brand_name"
            />
          </el-select>
        </div>
      </div>
      <div class="fixed bottom-0 left-0 w-full px-4 pb-4 bg-white/90 flex gap-4 z-10 filter-drawer-btns">
        <el-button class="flex-1" @click="onClearFilter">清空选择</el-button>
        <el-button class="flex-1" type="primary" @click="onConfirmFilter">确认</el-button>
      </div>
    </el-drawer>

    <!-- 缺陷选择弹出框 -->
    <el-dialog
      v-model="defectDialogVisible"
      title="选择缺陷"
      width="90%"
      :close-on-click-modal="false"
      class="rounded-xl"
    >
      <div class="flex flex-col gap-4">
        <el-select 
          v-model="selectedDefect"
          placeholder="请选择缺陷"
          class="w-full"
          filterable
        >
          <el-option
            v-for="item in defectnamesOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <template #footer>
        <div class="flex gap-2 justify-end">
          <el-button @click="defectDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleDefectSelect">确定</el-button>
        </div>
      </template>
    </el-dialog>

    <button
      v-show="showBackTop"
      @click="scrollToTop"
      class="fixed bottom-24 right-4 z-50 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center border border-gray-200 hover:bg-gray-100 transition"
      aria-label="回到顶部"
    >
      <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import {
  Search as IepSearch,
  House as IepHouse,
  CirclePlus as IepCirclePlus,
  User as IepUser,
  Picture as IepPicture,
  Loading as IepLoading,
  InfoFilled as IepInfoFilled,
  Expand,
  Fold
} from '@element-plus/icons-vue'
import { useRouter, useRoute } from 'vue-router'
import UnfoldCanvas from '@/components/UnfoldCanvas.vue'
import ThreeCigaretteBox from '@/components/ThreeCigaretteBox.vue'
import { getalldefectnames, getDefectCases, getProductBrands } from '@/api/index'
import axios from 'axios'

const search = ref('')
const currentTab = ref('home')
const modelType = ref()
const modelCategory = ref()
const unfoldCanvasRef = ref()
const threeCigaretteBoxRef = ref()
const filterDrawer = ref(false)
const filterType = ref('')
const filterMachine = ref('')
const filterProductBrand = ref('')
const productBrands = ref([])
const defectDialogVisible = ref(false)
const selectedFaceNumber = ref(null)
const selectedDefect = ref('')
const alldefectnames = ref([])
// 添加初始化状态标记
const isInitializing = ref(true)

// 模糊搜索建议函数
const querySearch = (queryString, callback) => {
  const results = queryString
    ? alldefectnames.value.filter(item => {
        return item.defect_name.toLowerCase().includes(queryString.toLowerCase())
      }).map(item => ({ value: item.defect_name }))
    : []
  callback(results)
}

// 处理搜索选择
const handleSearchSelect = () => {
  onSearch()
}

// 分页相关
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const defectCases = ref([])
const loading = ref(false)
const noMore = ref(false) // 是否还有更多数据

// 轮播图展开收缩状态
const isExpanded = ref(false)

// 路由相关
const router = useRouter()
const route = useRoute()

// 切换轮播图展开收缩状态
const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
}

// 获取缺陷案例列表
async function fetchDefectCases(isLoadMore = false) {
  if (loading.value || (isLoadMore && noMore.value)) return

  try {
    loading.value = true
    const res = await getDefectCases({
      modelType: modelType.value,
      defectName: selectedDefect.value,
      faceNumber: selectedFaceNumber.value,
      modelCategory: getModelCategoriesForSearch(),
      filterMachine: filterMachine.value,
      product_brand: filterProductBrand.value,
      title: search.value,
      page: currentPage.value,
      pageSize: pageSize.value
    })

    if (res.data.success) {
      if (isLoadMore) {
        // 加载更多时追加数据
        defectCases.value = [...defectCases.value, ...res.data.data.items]
      } else {
        // 新搜索时替换数据
        console.log('新搜索时替换数据', res.data.data.items)
        defectCases.value = res.data.data.items

      }
      total.value = res.data.data.total
      // 检查是否还有更多数据
      noMore.value = defectCases.value.length >= total.value
    } else {
      ElMessage.error(res.data?.message || '获取缺陷案例列表失败')
    }
  } catch (error) {
    console.error('获取缺陷案例列表失败:', error)
    ElMessage.error(error.response?.data?.message || '获取缺陷案例列表失败')
  } finally {
    loading.value = false
  }
}

// 加载更多数据
async function loadMore() {
  if (loading.value || noMore.value) return
  
  // 如果正在通过轮播图加载，显示不同的提示
  const isFromCarousel = defectCases.value.length > 0 && 
    document.documentElement.scrollTop + document.documentElement.clientHeight < document.documentElement.scrollHeight - 100
  
  if (isFromCarousel) {
    ElMessage({
      message: '正在加载更多内容...',
      type: 'info',
      duration: 1000
    })
  }

  currentPage.value++
  await fetchDefectCases(true)
}

// 检查是否需要加载更多
function checkLoadMore() {
  // 获取内容区域的元素
  const contentEl = document.querySelector('.home-page')
  if (!contentEl) return

  // 检查是否接近底部
  const { scrollTop, clientHeight, scrollHeight } = document.documentElement
  const threshold = 100 // 距离底部多少像素时触发加载

  if (scrollHeight - (scrollTop + clientHeight) < threshold) {
    loadMore()
  }
}

// 模型类别关联规则列表
// 定义不同模型类别之间的关联关系，用于搜索时自动包含相关类别
const modelCategoryRules = [
  {
    type: '包装', // 类型限制
    sourceCategory: '3D小盒', // 源类别
    relatedCategories: ['2D小盒(外)'] // 关联的类别
  },
  {
    type: '包装',
    sourceCategory: '2D小盒(外)',
    relatedCategories: ['3D小盒']
  }
  // 可以在这里添加更多规则
]

// 辅助函数：获取用于搜索的模型类别数组
function getModelCategoriesForSearch() {
  // 如果没有选择模型类别，直接返回空值
  if (!modelCategory.value) {
    return modelCategory.value
  }
  
  // 查找匹配的规则
  const rule = modelCategoryRules.find(rule => 
    rule.type === modelType.value && rule.sourceCategory === modelCategory.value
  )
  
  // 如果找到规则，返回包含源类别和关联类别的数组
  if (rule) {
    return [modelCategory.value, ...rule.relatedCategories]
  }
  
  // 没有匹配规则时，只返回当前选择的模型类别
  return modelCategory.value
}

// 重置搜索
function resetSearch() {
  currentPage.value = 1
  noMore.value = false
  defectCases.value = []
  fetchDefectCases()
}

// 处理搜索
function onSearch() {
  resetSearch()
  saveSearchParamsToQuery()
}

// 保存选中的缺陷信息
const selectedDefects = ref([])

// 类型选项
const typeOptions = [{
  label: '卷接',
  value: '卷接'
},{
  label: '包装',
  value: '包装'
}]

// 模型类别选项
const CategoryOptions = [{
  label: '卷接',
  value: [{
    label: '2D烟支',
    value: '2D烟支'
  },{
    label: '3D烟支',
    value: '3D烟支'
  }]
},{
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
}]

// 模型类别选项（计算属性）
const modelCategoryOptions = computed(() => {
  return CategoryOptions.find(item => item.label === modelType.value)?.value || []
})

// 激活的筛选条件标签（计算属性）
const activeFilterTags = computed(() => {
  const tags = []
  
  // 类型筛选
  if (modelType.value) {
    tags.push({
      key: 'modelType',
      label: '类型',
      value: modelType.value
    })
  }
  
  // 模型类别筛选
  if (modelCategory.value) {
    tags.push({
      key: 'modelCategory',
      label: '模型类型',
      value: modelCategory.value
    })
  }
  
  // 缺陷名称筛选
  if (selectedDefect.value) {
    tags.push({
      key: 'defectName',
      label: '缺陷',
      value: selectedDefect.value
    })
  }
  
  // 搜索关键词筛选
  if (search.value) {
    tags.push({
      key: 'search',
      label: '搜索',
      value: search.value
    })
  }
  
  // 机台号筛选
  if (filterMachine.value) {
    tags.push({
      key: 'filterMachine',
      label: '机台号',
      value: filterMachine.value
    })
  }
  
  // 产品牌号筛选
  if (filterProductBrand.value) {
    tags.push({
      key: 'filterProductBrand',
      label: '产品牌号',
      value: filterProductBrand.value
    })
  }
  
  return tags
})

// 移除单个筛选条件标签
const removeFilterTag = (key) => {
  switch (key) {
    case 'modelType':
      modelType.value = ''
      modelCategory.value = ''
      selectedDefect.value = ''
      clearSelectedDefects()
      break
    case 'modelCategory':
      modelCategory.value = ''
      clearSelectedDefects()
      break
    case 'defectName':
      selectedDefect.value = ''
      selectedFaceNumber.value = null
      clearSelectedDefects()
      break
    case 'search':
      search.value = ''
      break
    case 'filterMachine':
      filterMachine.value = ''
      break
    case 'filterProductBrand':
      filterProductBrand.value = ''
      break
  }
  
  // 重置搜索并保存状态
  resetSearch()
  saveSearchParamsToQuery()
}

const displayType = ref('box')

const showBackTop = ref(false)

function onHistory() {
  ElMessage.info('历史记录')
}
function onFilter() {
  ElMessage.info('筛选弹窗')
}
function switchTab(tab) {
  currentTab.value = tab
  ElMessage.info('切换到 ' + tab)
}
function toggleDisplayType() {
  displayType.value = displayType.value === 'box' ? 'bar' : 'box'
}
// 处理筛选确认
function onConfirmFilter() {
  filterDrawer.value = false
  // 同步类型值
  modelType.value = filterType.value
  // 应用筛选并获取数据
  resetSearch()
  saveSearchParamsToQuery()
}

// 处理页码改变
function handlePageChange(page) {
  currentPage.value = page
  fetchDefectCases()
}

// 处理每页数量改变
function handleSizeChange(size) {
  pageSize.value = size
  currentPage.value = 1 // 重置页码
  fetchDefectCases()
}

// 处理清空筛选
function onClearFilter() {
  // 首先清除所有相关的响应式数据
  filterType.value = ''
  filterMachine.value = ''
  filterProductBrand.value = ''
  modelType.value = ''
  modelCategory.value = ''
  selectedDefect.value = ''
  selectedFaceNumber.value = null
  search.value = ''
  
  // 清除选中的缺陷
  clearSelectedDefects()
  
  // 重置搜索并获取数据
  resetSearch()
  
  // 保存清空后的状态到路由query
  saveSearchParamsToQuery()
}
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
// 处理轮播图切换
function handleCarouselChange(newIndex, oldIndex) {
  // 当切换到最后一张图片时
  if (defectCases.value.length > 0 && newIndex === defectCases.value.length - 1) {
    // 如果还有更多数据，提前加载
    if (!noMore.value && !loading.value) {
      console.log('轮播图触发加载更多')
      loadMore()
    }
  }
}

function handleScroll() {
  showBackTop.value = window.scrollY > 200
  checkLoadMore()
}
function goAdd() {
  currentTab.value = 'add'
  router.push('/add')
}
function goDetail(id) {
  router.push(`/detail/${id}`)
}

// 缺陷列表选项（计算属性）
const defectnamesOptions = computed(() => {
  console.log('当前 filterType:', filterType.value)
  console.log('当前 alldefectnames:', alldefectnames.value)
  
  // 使用 modelType 而不是 filterType，因为我们需要根据当前选择的类型来筛选
  var arr = alldefectnames.value.filter(item => {
    return item.category === modelType.value
  })
  
  console.log('过滤后的数组:', arr)
  
  // 使用 Map 进行去重，以 defect_name 为键，保留权重最高的记录
  const uniqueMap = new Map()
  arr.forEach(item => {
    if (!uniqueMap.has(item.defect_name) || uniqueMap.get(item.defect_name).weight < item.weight) {
      uniqueMap.set(item.defect_name, item)
    }
  })
  
  // 转换为数组并排序
  arr = Array.from(uniqueMap.values()).map(item => {
    return {
      label: item.defect_name,
      value: item.defect_name,
      weight: item.weight
    }
  })
  
  // 按权重降序排序
  arr.sort((a, b) => b.weight - a.weight)
  
  return arr
})

// 处理面点击事件
function handleFaceClick(faceNumber) {
  if (!modelType.value) {
    ElMessage.warning('请先选择类型')
    return
  }
  console.log('点击的面编号:', faceNumber)
  // 直接将点击的面编号赋值给selectedFaceNumber，不需要额外的条件检查
  selectedFaceNumber.value = faceNumber
  
  // 如果该面已经选择过缺陷，则预填充
  const existingDefect = getFaceDefect(faceNumber)
  if (existingDefect) {
    selectedDefect.value = existingDefect.defectName
  } else {
    selectedDefect.value = ''
  }
  
  defectDialogVisible.value = true
}

// 处理缺陷选择
function handleDefectSelect() {
  if (!selectedDefect.value) {
    ElMessage.warning('请选择一个缺陷')
    return
  }

  console.log('选中的面:', selectedFaceNumber.value)
  console.log('选中的缺陷:', selectedDefect.value)
  ElMessage.success(`已选择缺陷: ${selectedDefect.value}`)
  
  defectDialogVisible.value = false
  resetSearch()
  saveSearchParamsToQuery()
}

// 获取面的缺陷信息
function getFaceDefect(faceNumber) {
  return selectedDefects.value.find(item => item.faceNumber === faceNumber)
}

// 清除所有选中的缺陷
function clearSelectedDefects() {
  selectedDefects.value = []
  if (unfoldCanvasRef.value) {
    unfoldCanvasRef.value.clearSelection()
  }
  if (threeCigaretteBoxRef.value) {
    threeCigaretteBoxRef.value.clearSelection()
  }
}

// 监听 modelType 变化时同步到 filterType
watch(() => modelType.value, (newType, oldType) => {
  filterType.value = newType
  // 只有当模型类型实际发生变化，且不是从空值变为有值时（即不是初始化加载时），才清除相关参数
  if (oldType && newType && oldType !== newType) {
    clearSelectedDefects()
    modelCategory.value = ''
    selectedDefect.value = ''
    selectedFaceNumber.value = null
    saveSearchParamsToQuery()
  }
})

// 监听 filterType 变化时同步到 modelType
watch(() => filterType.value, (newType) => {
  if (modelType.value !== newType) {
    modelType.value = newType
  }
})

// 监听模型类别变化时清除选中的缺陷
watch(() => modelCategory.value, () => {
  // 初始化期间不执行清除操作，避免清除刚恢复的搜索参数
  if (isInitializing.value) return
  
  clearSelectedDefects()
  saveSearchParamsToQuery()
})

// 监听搜索相关参数变化，自动保存到路由
watch([search, selectedDefect, selectedFaceNumber, filterMachine, filterProductBrand], () => {
  saveSearchParamsToQuery()
}, { deep: true })

// 监听路由query变化，更新搜索参数
watch(() => route.query, () => {
  loadSearchParamsFromQuery()
  resetSearch()
}, { deep: true })

// 获取所有缺陷列表
async function get_alldefectnames() {
  try {
    let res = await getalldefectnames()
    if (res.data.success) {
      console.log('获取到的缺陷列表:', res.data.data)
      alldefectnames.value = res.data.data
    } else {
      ElMessage.error(res.data?.message || '获取产品缺陷列表失败')
    }
  } catch (error) {
    console.error('获取产品缺陷列表失败:', error)
    ElMessage.error(error.response?.data?.message || '获取产品缺陷列表失败')
  }
}

// 获取产品牌号列表
async function get_product_brands() {
  try {
    let res = await getProductBrands()
    if (res.data.success) {
      console.log('获取到的产品牌号列表:', res.data.data)
      productBrands.value = res.data.data
    } else {
      ElMessage.error(res.data?.message || '获取产品牌号列表失败')
    }
  } catch (error) {
    console.error('获取产品牌号列表失败:', error)
    ElMessage.error(error.response?.data?.message || '获取产品牌号列表失败')
  }
}

// 处理图片路径
const getImageUrl = (path) => {
  if (!path) return ''
  return path.startsWith('http') ? path : `${axios.defaults.baseURL}${path}`
}

// 保存搜索参数到路由query
const saveSearchParamsToQuery = () => {
  // 直接创建新的query对象，不合并现有参数，确保清除功能能彻底清空
  const query = {}
  
  // 只添加当前需要的参数
  if (search.value) query.search = search.value
  if (modelType.value) query.modelType = modelType.value
  if (selectedDefect.value) query.defectName = selectedDefect.value
  if (selectedFaceNumber.value) query.faceNumber = selectedFaceNumber.value
  // 注意：这里仍然保存用户选择的单个模型类别，而不是搜索时使用的多个类别
  // 这样可以确保从路由恢复时，用户看到的是他们最初选择的类别
  if (modelCategory.value) query.modelCategory = modelCategory.value
  if (filterMachine.value) query.filterMachine = filterMachine.value
  if (filterProductBrand.value) query.productBrand = filterProductBrand.value
  
  router.replace({
    query
  })
}

// 从路由query中读取搜索参数
const loadSearchParamsFromQuery = () => {
  // 直接从路由query中获取所有参数，然后依次赋值给对应的ref对象
  search.value = route.query.search || ''
  selectedDefect.value = route.query.defectName || ''
  // 将路由query中的faceNumber转换为数字类型，因为路由query中的值是字符串
  selectedFaceNumber.value = route.query.faceNumber ? parseInt(route.query.faceNumber, 10) : null
  
  // 先设置modelType，再设置modelCategory，避免监听器触发错误
  modelType.value = route.query.modelType || ''
  filterType.value = modelType.value
  
  // 最后设置modelCategory，确保所有依赖都已准备就绪
  modelCategory.value = route.query.modelCategory || ''
  filterMachine.value = route.query.filterMachine || ''
  filterProductBrand.value = route.query.productBrand || ''
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  get_alldefectnames()
  get_product_brands()
  
  // 从路由query中加载搜索参数
  loadSearchParamsFromQuery()
  
  // 初始化时获取数据
  fetchDefectCases()
  
  // 初始化完成，设置标记为false
  isInitializing.value = false
})
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.model-box {
  font-size: 1.5rem;
  color: #888;
}
.bottom-nav {
  border-top: 1px solid #eee;
}
.nav-item {
  width: 60px;
  padding: 4px 0;
  text-align: center;
}
::v-deep(.w-better-select-dropdown) {
  min-width: 90vw !important;
  max-width: 95vw !important;
  left: 50% !important;
  transform: translateX(-50%) !important;
  border-radius: 1rem;
}
::v-deep(.filter-drawer) {
  border-radius: 1.5rem 1.5rem 0 0;
  min-height: 220px;
  padding-bottom: 70px;
}
.filter-drawer-btns {
  border-radius: 0 0 1.5rem 1.5rem;
}
/* 添加行数限制 */
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 自定义轮播图指示器样式 */
:deep(.el-carousel__indicators) {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  background-color: rgba(0, 0, 0, 0.3);
  padding: 4px 8px;
  border-radius: 12px;
  margin-bottom: 8px;
}

:deep(.el-carousel__button) {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.6);
}

:deep(.el-carousel__indicator.is-active .el-carousel__button) {
  background-color: #fff;
}

/* 轮播图高度过渡效果 */
:deep(.el-carousel__container) {
  transition: height 0.3s ease;
}

:deep(.el-carousel__item) {
  transition: height 0.3s ease;
}

/* 图片容器样式 */
:deep(.el-carousel__item img) {
  max-height: 100%;
  object-fit: contain;
}

/* 确保轮播图左右按钮一直显示 */
:deep(.el-carousel__arrow) {
  display: block !important;
  opacity: 0.7;
}

:deep(.el-carousel__arrow:hover) {
  opacity: 1;
  background-color: rgba(0, 0, 0, 0.5) !important;
}

/* 调整轮播图容器高度 */
:deep(.el-carousel__container) {
  transition: height 0.3s ease;
}

/* 调整轮播图按钮样式 */
:deep(.el-carousel__arrow) {
  background-color: rgba(0, 0, 0, 0.3);
}

:deep(.el-carousel__arrow--left) {
  left: 10px;
}

:deep(.el-carousel__arrow--right) {
  right: 10px;
}
</style>

