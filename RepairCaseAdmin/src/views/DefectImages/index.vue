<template>
  <div class="defect-images-page">
    <PageHeader 
      title="缺陷图片管理" 
      @add="handleAdd"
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
      @edit="handleEdit"
      @delete="handleDelete"
      @selection-change="handleSelectionChange"
    />

    <Pagination
      v-model:page="pagination.page"
      v-model:page-size="pagination.pageSize"
      :total="pagination.total"
      @change="handlePageChange"
    />

    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="100px"
      >
        <el-form-item label="关联案例" prop="case_id">
          <el-input v-model="formData.case_id" placeholder="请输入案例ID" />
        </el-form-item>
        <el-form-item label="文件路径" prop="file_path">
          <el-input v-model="formData.file_path" placeholder="请输入文件路径" />
        </el-form-item>
        <el-form-item label="是否主图">
          <el-switch v-model="formData.is_main" :active-value="1" :inactive-value="0" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getDefectImages, addDefectImage, updateDefectImage, deleteDefectImage } from '@/api/defect-images'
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
  }
]

const tableColumns = [
  { prop: 'image_id', label: 'ID', width: 80 },
  { prop: 'case_id', label: '案例ID', width: 100 },
  { prop: 'file_path', label: '文件路径', width: 300 },
  { prop: 'is_main', label: '是否主图', width: 100 },
  { prop: 'created_at', label: '创建时间', width: 180 }
]

const dialogVisible = ref(false)
const dialogTitle = ref('新增缺陷图片')
const formRef = ref(null)
const formData = reactive({
  case_id: '',
  file_path: '',
  is_main: 0
})

const formRules = {
  case_id: [{ required: true, message: '请输入案例ID', trigger: 'blur' }],
  file_path: [{ required: true, message: '请输入文件路径', trigger: 'blur' }]
}

const selectedRows = ref([])

const loadData = async () => {
  loading.value = true
  try {
    const res = await getDefectImages()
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

const handleAdd = () => {
  dialogTitle.value = '新增缺陷图片'
  Object.assign(formData, { case_id: '', file_path: '', is_main: 0 })
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑缺陷图片'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除该缺陷图片吗？', '提示', {
      type: 'warning'
    })
    await deleteDefectImage(row.image_id)
    ElMessage.success('删除成功')
    loadData()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

const handleSubmit = async () => {
  try {
    await formRef.value.validate()
    if (formData.image_id) {
      await updateDefectImage(formData.image_id, formData)
      ElMessage.success('更新成功')
    } else {
      await addDefectImage(formData)
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
    loadData()
  } catch (error) {
    if (error !== false) {
      ElMessage.error('操作失败')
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
.defect-images-page {
  padding: 20px;
}
</style>
