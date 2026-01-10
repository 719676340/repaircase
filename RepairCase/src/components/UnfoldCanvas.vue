<template>
  <div id="container" ref="containerRef">
    <canvas ref="unfoldCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, defineEmits, watch } from 'vue'

const props = defineProps({
  selectedFace: {
    type: Number,
    default: null
  }
})

const emit = defineEmits(['face-click'])
const unfoldCanvas = ref(null)
const containerRef = ref(null)
let selectedShape = null  // 鼠标悬停的面
let selectedFace = null  // 选中的面
let ctx = null
let resizeObserver = null
let isCanvasReady = false

// 面参数
const faceNames = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]
const faceColors = ['#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff']
const highlightColor = '#ff8800'

// 基础尺寸
const baseWidth=[21,52,21]
const baseHeight = [18,26,22,12,75,22,61] // 基础高度 [耳1,耳2,耳3,耳4,主体,顶,底]
const topOffset = [13,18,15]   // 顶部收窄尺寸 [侧面,顶面,底面]

function isPointInPath(x, y, points) {
  ctx.beginPath()
  ctx.moveTo(points[0].x, points[0].y)
  for(let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y)
  }
  ctx.closePath()
  return ctx.isPointInPath(x, y)
}

function draw() {
  if (!unfoldCanvas.value || !isCanvasReady) return

  const canvas = unfoldCanvas.value
  const width = canvas.width
  const height = canvas.height
  // 计算展开图的目标宽高，使其宽度为父容器的80%，高度等比缩放
  var totalWidth = baseHeight.reduce((a,b)=>a+b)
  var totalHeight = baseWidth.reduce((a,b)=>a+b)
  const targetWidth = width * 0.8
  const scale = targetWidth / totalWidth
  const targetHeight = totalHeight * scale
  // 居中展开图
  const startX = (width - targetWidth) / 2
  const startY = (height - targetHeight) / 2
  // 生成缩放后的shapes
  const shapes = [
    // 1
    [
      {x: startX, y: startY+baseWidth[0]*scale},
      {x: startX+baseHeight[0]*scale, y: startY+baseWidth[0]*scale},
      {x: startX+baseHeight[0]*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX, y: startY+(baseWidth[0]+baseWidth[1])*scale}
    ],
    // 2
    [
      {x: startX+baseHeight[0]*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale},
      {x: startX+baseHeight[0]*scale+topOffset[0]*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale}
    ],
    // 3
    [
      {x: startX+baseHeight[0]*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+baseHeight[0]*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale}
    ],
    // 4
    [
      {x: startX+baseHeight[0]*scale+topOffset[0]*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+baseHeight[0]*scale, y: startY+baseWidth[0]*scale}
    ],
    // 5
    [
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale}
    ],
    // 6
    [
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale}
    ],
    // 7
    [
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1])*scale, y: startY+baseWidth[0]*scale}
    ],
    // 8
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale}
    ],
    // 9
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale}
    ],
    // 10
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2])*scale, y: startY+baseWidth[0]*scale}
    ],
    // 11
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale+topOffset[1]*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale}
    ],
    // 12
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale}
    ],
    // 13
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale+topOffset[1]*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3])*scale, y: startY+baseWidth[0]*scale}
    ],
    // 14
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale}
    ],
    // 15
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale}
    ],
    // 16
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4])*scale, y: startY+baseWidth[0]*scale}
    ],
    // 17
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5]+baseHeight[6])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5]+baseHeight[6])*scale+topOffset[2]*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY+(baseWidth[0]+baseWidth[1]+baseWidth[2])*scale}
    ],
    // 18
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5]+baseHeight[6])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5]+baseHeight[6])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY+(baseWidth[0]+baseWidth[1])*scale}
    ],
    // 19
    [
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5]+baseHeight[6])*scale+topOffset[2]*scale, y: startY},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5]+baseHeight[6])*scale, y: startY+baseWidth[0]*scale},
      {x: startX+(baseHeight[0]+baseHeight[1]+baseHeight[2]+baseHeight[3]+baseHeight[4]+baseHeight[5])*scale, y: startY+baseWidth[0]*scale}
    ]
  ]

  ctx.clearRect(0, 0, width, height)
  for (let i = 0; i < faceNames.length; i++) {
    ctx.beginPath()
    // 如果面被选中则显示高亮色，否则显示默认色
    ctx.fillStyle = selectedFace === i ? highlightColor : faceColors[i]
    ctx.moveTo(...Object.values(shapes[i][0]))
    shapes[i].slice(1).forEach(point => ctx.lineTo(point.x, point.y))
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  }
  return shapes
}

function handleMouseMove(e) {
  const rect = unfoldCanvas.value.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const shapes = draw()
  
  // 检查鼠标是否在任何面上
  for (let i = 0; i < shapes.length; i++) {
    if (isPointInPath(x, y, shapes[i])) {
      if (selectedShape !== i) {
        selectedShape = i
        // 如果鼠标移动到新的面上，临时显示高亮
        if (selectedFace !== i) {
          ctx.beginPath()
          ctx.fillStyle = highlightColor
          ctx.moveTo(...Object.values(shapes[i][0]))
          shapes[i].slice(1).forEach(point => ctx.lineTo(point.x, point.y))
          ctx.closePath()
          ctx.fill()
          ctx.stroke()
        }
      }
      return
    }
  }
  selectedShape = null
  draw()
}

function handleMouseLeave() {
  selectedShape = null
  draw()
}

function handleClick(e) {
  const rect = unfoldCanvas.value.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const shapes = draw()
  
  // 检查点击位置是否在任何面上
  for (let i = 0; i < shapes.length; i++) {
    if (isPointInPath(x, y, shapes[i])) {
      selectedFace = i
      emit('face-click', faceNames[i])
      draw()
      return
    }
  }
}

// 新增：提供一个方法让父组件可以清除选中状态
function clearSelection() {
  selectedFace = null
  selectedShape = null
  draw()
}

defineExpose({
  clearSelection
})

// 监听外部传入的 selectedFace
watch(() => props.selectedFace, (newValue) => {
  if (newValue !== null && newValue !== undefined) {
    // 转换为数字类型，因为路由参数中的值是字符串
    const faceNumber = typeof newValue === 'string' ? parseInt(newValue, 10) : newValue
    // 将 faceNumber（如 18）转换为对应的数组索引（如 17）
    const faceIndex = faceNames.indexOf(faceNumber)
    if (faceIndex !== -1 && faceIndex !== selectedFace) {
      selectedFace = faceIndex
      if (isCanvasReady) {
        draw()
      }
    }
  } else if (selectedFace !== null) {
    selectedFace = null
    if (isCanvasReady) {
      draw()
    }
  }
}, { immediate: true })

function resizeCanvas() {
  const canvas = unfoldCanvas.value
  const container = containerRef.value
  if (!canvas || !container) return
  const rect = container.getBoundingClientRect()
  canvas.width = rect.width
  canvas.height = rect.height
  canvas.style.width = rect.width + 'px'
  canvas.style.height = rect.height + 'px'
  ctx = canvas.getContext('2d')
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  isCanvasReady = true
  // 当canvas准备好后，重新检查selectedFace并绘制，确保从详情页返回后能正确显示选中面
  if (props.selectedFace !== null && props.selectedFace !== undefined) {
    const faceNumber = typeof props.selectedFace === 'string' ? parseInt(props.selectedFace, 10) : props.selectedFace
    const faceIndex = faceNames.indexOf(faceNumber)
    if (faceIndex !== -1 && faceIndex !== selectedFace) {
      selectedFace = faceIndex
    }
  }
  draw()
}

onMounted(() => {
  ctx = unfoldCanvas.value.getContext('2d')
  resizeCanvas()
  unfoldCanvas.value.addEventListener('mousemove', handleMouseMove)
  unfoldCanvas.value.addEventListener('mouseleave', handleMouseLeave)
  unfoldCanvas.value.addEventListener('click', handleClick)
  // 监听容器大小变化
  resizeObserver = new window.ResizeObserver(() => {
    resizeCanvas()
  })
  resizeObserver.observe(containerRef.value)
})

onBeforeUnmount(() => {
  isCanvasReady = false
  if (unfoldCanvas.value) {
    unfoldCanvas.value.removeEventListener('mousemove', handleMouseMove)
    unfoldCanvas.value.removeEventListener('mouseleave', handleMouseLeave)
    unfoldCanvas.value.removeEventListener('click', handleClick)
  }
  if (resizeObserver && containerRef.value) {
    resizeObserver.unobserve(containerRef.value)
    resizeObserver.disconnect()
  }
})
</script>

<style scoped>
#container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
canvas {
  width: 100%;
  height: 100%;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.08);
  display: block;
}
</style>