<template>
  <div class="defect-categories-page">
    <PageHeader 
      title="缺陷特征管理" 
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
        <el-form-item label="机台种类" prop="category">
          <el-select v-model="formData.category" placeholder="请选择">
            <el-option label="卷接" value="卷接" />
            <el-option label="包装" value="包装" />
          </el-select>
        </el-form-item>
        <el-form-item label="产品部件" prop="product_part">
          <el-input v-model="formData.product_part" placeholder="请输入产品部件" />
        </el-form-item>
        <el-form-item label="缺陷名称" prop="defect_name">
          <el-input v-model="formData.defect_name" placeholder="请输入缺陷名称" />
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
import { getDefectCategories, addDefectCategory, updateDefectCategory, deleteDefectCategory } from '@/api/defect-categories'
import PageHeader from '@/components/common/PageHeader.vue'
import SearchBar from '@/components/common/SearchBar.vue'
import DataTable from '@/components/common/DataTable.vue'
import Pagination from '@/components/common/Pagination.vue'
import { MACHINE_CATEGORY_OPTIONS } from '@/utils/constants'

const tableData = ref([])
const loading = ref(false)

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

const searchFields = [
  {
    prop: 'category',
    label: '机台种类',
    type: 'select',
    options: MACHINE_CATEGORY_OPTIONS
  },
  {
    prop: 'product_part',
    label: '产品部件',
    type: 'input'
  },
  {
    prop: 'defect_name',
    label: '缺陷名称',
    type: 'input'
  }
]

const tableColumns = [
  { prop: 'defect_id', label: 'ID', width: 80 },
  { prop: 'category', label: '机台种类', width: 120 },
  { prop: 'product_part', label: '产品部件', width: 150 },
  { prop: 'defect_name', label: '缺陷名称', width: 200 }
]

const dialogVisible = ref(false)
const dialogTitle = ref('新增缺陷特征')
const formRef = ref(null)
const formData = reactive({
  category: '',
  product_part: '',
  defect_name: ''
})

const formRules = {
  category: [{ required: true, message: '请选择机台种类', trigger: 'change' }],
  product_part: [{ required: true, message: '请输入产品部件', trigger: 'blur' }],
  defect_name: [{ required: true, message: '请输入缺陷名称', trigger: 'blur' }]
}

const selectedRows = ref([])

const loadData = async () => {
  loading.value = true
  try {
    const res = await getDefectCategories()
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
  dialogTitle.value = '新增缺陷特征'
  Object.assign(formData, { category: '', product_part: '', defect_name: '' })
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑缺陷特征'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除该缺陷特征吗？', '提示', {
      type: 'warning'
    })
    await deleteDefectCategory(row.defect_id)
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
    if (formData.defect_id) {
      await updateDefectCategory(formData.defect_id, formData)
      ElMessage.success('更新成功')
    } else {
      await addDefectCategory(formData)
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
.defect-categories-page {
  padding: 20px;
}
</style>
