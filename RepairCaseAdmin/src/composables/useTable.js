import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

export function useTable(apiFunction) {
  const tableData = ref([])
  const loading = ref(false)
  const pagination = reactive({
    page: 1,
    pageSize: 10,
    total: 0
  })

  const loadData = async (params = {}) => {
    loading.value = true
    try {
      const res = await apiFunction(params)
      tableData.value = res.data
      pagination.total = res.data.length
    } catch (error) {
      ElMessage.error('加载数据失败')
    } finally {
      loading.value = false
    }
  }

  const handlePageChange = () => {
    loadData()
  }

  return {
    tableData,
    loading,
    pagination,
    loadData,
    handlePageChange
  }
}
