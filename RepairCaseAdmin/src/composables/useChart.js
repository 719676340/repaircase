import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

export function useChart(chartRef, option) {
  const chartInstance = ref(null)

  const initChart = () => {
    if (chartRef.value) {
      chartInstance.value = echarts.init(chartRef.value)
      chartInstance.value.setOption(option)
    }
  }

  const resizeChart = () => {
    if (chartInstance.value) {
      chartInstance.value.resize()
    }
  }

  const updateChart = (newOption) => {
    if (chartInstance.value) {
      chartInstance.value.setOption(newOption)
    }
  }

  const disposeChart = () => {
    if (chartInstance.value) {
      chartInstance.value.dispose()
      chartInstance.value = null
    }
  }

  onMounted(() => {
    initChart()
    window.addEventListener('resize', resizeChart)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', resizeChart)
    disposeChart()
  })

  return {
    chartInstance,
    initChart,
    resizeChart,
    updateChart,
    disposeChart
  }
}
