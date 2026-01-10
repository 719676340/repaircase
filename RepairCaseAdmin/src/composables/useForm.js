import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

export function useForm(apiFunction, initialData = {}) {
  const formRef = ref(null)
  const formData = reactive({ ...initialData })
  const dialogVisible = ref(false)
  const dialogTitle = ref('新增')

  const openAdd = () => {
    dialogTitle.value = '新增'
    Object.assign(formData, initialData)
    dialogVisible.value = true
  }

  const openEdit = (row) => {
    dialogTitle.value = '编辑'
    Object.assign(formData, row)
    dialogVisible.value = true
  }

  const submit = async () => {
    try {
      await formRef.value.validate()
      const id = formData.id || formData.model_id || formData.brand_id || formData.defect_id || formData.case_id || formData.image_id || formData.modification_id
      if (id) {
        await apiFunction.update(id, formData)
        ElMessage.success('更新成功')
      } else {
        await apiFunction.add(formData)
        ElMessage.success('添加成功')
      }
      dialogVisible.value = false
      return true
    } catch (error) {
      if (error !== false) {
        ElMessage.error('操作失败')
      }
      return false
    }
  }

  return {
    formRef,
    formData,
    dialogVisible,
    dialogTitle,
    openAdd,
    openEdit,
    submit
  }
}
