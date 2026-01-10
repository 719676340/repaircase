import { ref } from 'vue'
import { ElMessage } from 'element-plus'

export function useUpload() {
  const uploading = ref(false)
  const fileList = ref([])

  const beforeUpload = (file) => {
    const isImage = file.type.startsWith('image/')
    const isLt5M = file.size / 1024 / 1024 < 5

    if (!isImage) {
      ElMessage.error('只能上传图片文件!')
    }
    if (!isLt5M) {
      ElMessage.error('图片大小不能超过 5MB!')
    }
    return isImage && isLt5M
  }

  const handleSuccess = (response, file) => {
    ElMessage.success('上传成功')
    fileList.value.push({
      name: file.name,
      url: response.data.url
    })
  }

  const handleError = () => {
    ElMessage.error('上传失败')
  }

  return {
    uploading,
    fileList,
    beforeUpload,
    handleSuccess,
    handleError
  }
}
