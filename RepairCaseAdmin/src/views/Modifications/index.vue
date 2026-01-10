<template>
  <div class="modifications-page">
    <PageHeader 
      title="修改记录管理" 
    />

    <SearchBar 
      :fields="searchFields"
      @search="handleSearch"
      @reset="handleReset"
    />

    <DataTable
      :columns="tableColumns"
      :data="tableData"
      :loading="loading"
      :selection="true"
      @delete="handleDelete"
      @selection-change="handleSelectionChange"
    />

    <Pagination
      v-model:page="pagination.page"
      v-model:page-size="pagination.pageSize"
      :total="pagination.total"
      @change="handlePageChange"
    />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getModifications, deleteModification } from '@/api/modifications'
import PageHeader from '@/components/common/PageHeader.vue'
import SearchBar from '@/components/common/SearchBar.vue'
import DataTable from '@/components/common/DataTable.vue'
import Pagination from '@/components/common/Pagination.vue'

const tableData = ref([])
const loading = ref(false)

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

const searchFields = [
  {
    prop: 'case_id',
    label: '案例ID',
    type: 'input'
  },
  {
    prop: 'field_name',
    label: '字段名称',
    type: 'input'
  }
]

const tableColumns = [
  { prop: 'modification_id', label: 'ID', width: 80 },
  { prop: 'case_id', label: '案例ID', width: 100 },
  { prop: 'field_name', label: '字段名称', width: 150 },
  { prop: 'old_value', label: '旧值', width: 150 },
  { prop: 'new_value', label: '新值', width: 150 },
  { prop: 'modified_by', label: '修改人', width: 120 },
  { prop: 'modified_at', label: '修改时间', width: 180 }
]

const selectedRows = ref([])

const loadData = async () => {
  loading.value = true
  try {
    const res = await getModifications()
    tableData.value = res.data
    pagination.total = res.data.length
  } catch (error) {
    ElMessage.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = (params) => {
  console.log('搜索参数:', params)
  loadData()
}

const handleReset = () => {
  loadData()
}

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除该修改记录吗？', '提示', {
      type: 'warning'
    })
    await deleteModification(row.modification_id)
    ElMessage.success('删除成功')
    loadData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

const handleSelectionChange = (selection) => {
  selectedRows.value = selection
}

const handlePageChange = () => {
  loadData()
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.modifications-page {
  padding: 20px;
}
</style>
