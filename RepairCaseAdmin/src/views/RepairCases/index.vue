<template>
  <div class="repair-cases-page">
    <PageHeader 
      title="维修案例管理" 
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
      width="800px"
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="120px"
      >
        <el-form-item label="提交人员" prop="username">
          <el-input v-model="formData.username" placeholder="请输入提交人员" />
        </el-form-item>
        <el-form-item label="机型种类" prop="machine_category">
          <el-select v-model="formData.machine_category" placeholder="请选择">
            <el-option label="卷接" value="卷接" />
            <el-option label="包装" value="包装" />
          </el-select>
        </el-form-item>
        <el-form-item label="机型号" prop="model_name">
          <el-input v-model="formData.model_name" placeholder="请输入机型号" />
        </el-form-item>
        <el-form-item label="机台号" prop="machine_number">
          <el-input v-model="formData.machine_number" placeholder="请输入机台号" />
        </el-form-item>
        <el-form-item label="案例标题" prop="title">
          <el-input v-model="formData.title" placeholder="请输入案例标题" />
        </el-form-item>
        <el-form-item label="产品缺陷" prop="defect_description">
          <el-input
            v-model="formData.defect_description"
            type="textarea"
            :rows="3"
            placeholder="请输入产品缺陷描述"
          />
        </el-form-item>
        <el-form-item label="故障原因">
          <el-input
            v-model="formData.failure_cause"
            type="textarea"
            :rows="2"
            placeholder="请输入故障原因"
          />
        </el-form-item>
        <el-form-item label="解决方法">
          <el-input
            v-model="formData.solution"
            type="textarea"
            :rows="2"
            placeholder="请输入解决方法"
          />
        </el-form-item>
        <el-form-item label="预防措施">
          <el-input
            v-model="formData.preventive_measures"
            type="textarea"
            :rows="2"
            placeholder="请输入预防措施"
          />
        </el-form-item>
        <el-form-item label="造成原因">
          <el-select v-model="formData.cause_type" placeholder="请选择">
            <el-option label="人为原因" value="human" />
            <el-option label="设备原因" value="machine" />
            <el-option label="其他原因" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="产品牌号">
          <el-input v-model="formData.product_brand" placeholder="请输入产品牌号" />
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
import { getRepairCases, addRepairCase, updateRepairCase, deleteRepairCase } from '@/api/repair-cases'
import PageHeader from '@/components/common/PageHeader.vue'
import SearchBar from '@/components/common/SearchBar.vue'
import DataTable from '@/components/common/DataTable.vue'
import Pagination from '@/components/common/Pagination.vue'
import { MACHINE_CATEGORY_OPTIONS, CAUSE_TYPE_OPTIONS } from '@/utils/constants'

const tableData = ref([])
const loading = ref(false)

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

const searchFields = [
  {
    prop: 'username',
    label: '提交人员',
    type: 'input'
  },
  {
    prop: 'machine_category',
    label: '机型种类',
    type: 'select',
    options: MACHINE_CATEGORY_OPTIONS
  },
  {
    prop: 'title',
    label: '案例标题',
    type: 'input'
  }
]

const tableColumns = [
  { prop: 'case_id', label: 'ID', width: 80 },
  { prop: 'username', label: '提交人员', width: 120 },
  { prop: 'machine_category', label: '机型种类', width: 100 },
  { prop: 'model_name', label: '机型号', width: 120 },
  { prop: 'machine_number', label: '机台号', width: 100 },
  { prop: 'title', label: '案例标题', width: 200 },
  { prop: 'defect_description', label: '产品缺陷', width: 200 }
]

const dialogVisible = ref(false)
const dialogTitle = ref('新增维修案例')
const formRef = ref(null)
const formData = reactive({
  username: '',
  machine_category: '',
  model_name: '',
  machine_number: '',
  title: '',
  defect_description: '',
  failure_cause: '',
  solution: '',
  preventive_measures: '',
  cause_type: '',
  product_brand: ''
})

const formRules = {
  username: [{ required: true, message: '请输入提交人员', trigger: 'blur' }],
  machine_category: [{ required: true, message: '请选择机型种类', trigger: 'change' }],
  model_name: [{ required: true, message: '请输入机型号', trigger: 'blur' }],
  machine_number: [{ required: true, message: '请输入机台号', trigger: 'blur' }],
  title: [{ required: true, message: '请输入案例标题', trigger: 'blur' }],
  defect_description: [{ required: true, message: '请输入产品缺陷描述', trigger: 'blur' }]
}

const selectedRows = ref([])

const loadData = async () => {
  loading.value = true
  try {
    const res = await getRepairCases()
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
  dialogTitle.value = '新增维修案例'
  Object.assign(formData, {
    username: '',
    machine_category: '',
    model_name: '',
    machine_number: '',
    title: '',
    defect_description: '',
    failure_cause: '',
    solution: '',
    preventive_measures: '',
    cause_type: '',
    product_brand: ''
  })
  dialogVisible.value = true
}

const handleEdit = (row) => {
  dialogTitle.value = '编辑维修案例'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除该维修案例吗？', '提示', {
      type: 'warning'
    })
    await deleteRepairCase(row.case_id)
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
    if (formData.case_id) {
      await updateRepairCase(formData.case_id, formData)
      ElMessage.success('更新成功')
    } else {
      await addRepairCase(formData)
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
.repair-cases-page {
  padding: 20px;
}
</style>
