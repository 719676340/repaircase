<template>
  <div class="product-brands-page">
    <PageHeader 
      title="产品牌号管理" 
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
        <el-form-item label="牌号名称" prop="brand_name">
          <el-input v-model="formData.brand_name" placeholder="请输入牌号名称" />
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
import { getProductBrands, addProductBrand, updateProductBrand, deleteProductBrand } from '@/api/product-brands'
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
    prop: 'brand_name',
    label: '牌号名称',
    type: 'input'
  }
]

const tableColumns = [
  { prop: 'brand_id', label: 'ID', width: 80 },
  { prop: 'brand_name', label: '牌号名称', width: 200 },
  { prop: 'created_at', label: '创建时间', width: 180 }
]

const dialogVisible = ref(false)
const dialogTitle = ref('新增产品牌号')
const formRef = ref(null)
const formData = reactive({
  brand_name: ''
})

const formRules = {
  brand_name: [{ required: true, message: '请输入牌号名称', trigger: 'blur' }]
}

const selectedRows = ref([])

const loadData = async () => {
  loading.value = true
  try {
    const res = await getProductBrands()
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
  dialogTitle.value = '新增产品牌号'
  Object.assign(formData, { brand_name: '' })
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑产品牌号'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除该产品牌号吗？', '提示', {
      type: 'warning'
    })
    await deleteProductBrand(row.brand_id)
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
    if (formData.brand_id) {
      await updateProductBrand(formData.brand_id, formData)
      ElMessage.success('更新成功')
    } else {
      await addProductBrand(formData)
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
.product-brands-page {
  padding: 20px;
}
</style>
