import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { batchDelete, batchExport } from '@/api/batch'

export function useBatch() {
  const selectedIds = ref([])
  const batchLoading = ref(false)

  const handleSelectionChange = (selection) => {
    selectedIds.value = selection.map(item => item.id || item.model_id || item.brand_id || item.defect_id || item.case_id || item.image_id || item.modification_id)
  }

  const handleBatchDelete = async (type) => {
    if (selectedIds.value.length === 0) {
      ElMessage.warning('请先选择要删除的数据')
      return
    }

    try {
      await ElMessageBox.confirm(`确定要删除选中的 ${selectedIds.value.length} 条数据吗？`, '批量删除', {
        type: 'warning'
      })

      batchLoading.value = true
      await batchDelete({ type, ids: selectedIds.value })
      ElMessage.success('批量删除成功')
      selectedIds.value = []
      return true
    } catch (error) {
      if (error !== 'cancel') {
        ElMessage.error('批量删除失败')
      }
      return false
    } finally {
      batchLoading.value = false
    }
  }

  const handleBatchExport = async (type) => {
    if (selectedIds.value.length === 0) {
      ElMessage.warning('请先选择要导出的数据')
      return
    }

    try {
      batchLoading.value = true
      const res = await batchExport({ type, ids: selectedIds.value })
      ElMessage.success('导出成功')
      window.open(res.data.download_url)
      return true
    } catch (error) {
      ElMessage.error('导出失败')
      return false
    } finally {
      batchLoading.value = false
    }
  }

  return {
    selectedIds,
    batchLoading,
    handleSelectionChange,
    handleBatchDelete,
    handleBatchExport
  }
}
