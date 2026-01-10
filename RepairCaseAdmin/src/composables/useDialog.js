import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'

export function useDialog() {
  const dialogVisible = ref(false)

  const confirm = (message, title = '提示') => {
    return ElMessageBox.confirm(message, title, {
      type: 'warning'
    }).then(() => true).catch(() => false)
  }

  const open = () => {
    dialogVisible.value = true
  }

  const close = () => {
    dialogVisible.value = false
  }

  return {
    dialogVisible,
    confirm,
    open,
    close
  }
}
