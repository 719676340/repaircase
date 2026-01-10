<template>
  <div class="cigarette-box-container">
    <canvas ref="threeCanvas" class="three-canvas"></canvas>
    <button class="reset-view-btn" @click="resetView">恢复初始视角</button>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
// three.js 需通过npm依赖引入，假设已安装
import * as THREE from 'three'

const props = defineProps({
  selectedFace: {
    type: Number,
    default: null
  }
})

const emit = defineEmits(['face-click'])

const threeCanvas = ref(null)
let renderer = null, scene = null, camera = null, raycaster = null, mouse = null, animationId = null
let isDragging = false
let lastX = 0, lastY = 0
let targetRotationX = 0, targetRotationY = 0
let boxBody = null, boxLid = null, boxGroup = null

// 烟包每个面的名称
const faceNames = [
  '盒身后面','盒身右侧', '盒身前面','盒身左侧', '盒身顶面', '盒身底面' ,
  '盖子后侧', '盖子右侧', '盖子前面', '盖子左面', '盖子顶面', '盖子底面'
]

// 面映射关系：3D面索引 -> 2D小盒外面的面编号
// 这里需要根据实际对应关系调整，以下是初步映射
const faceMapping = [
  { threeDIndex: 2, twoDNumber: 18, name: '盒身前面' },   
  { threeDIndex: 1, twoDNumber: 17, name: '盒身右侧' },   
  { threeDIndex: 0, twoDNumber: 12, name: '盒身后面' },   
  { threeDIndex: 3, twoDNumber: 19, name: '盒身左侧' },   
  { threeDIndex: 5, twoDNumber: 15, name: '盒身底面' },   
  { threeDIndex: 8, twoDNumber: 3, name: '盖子前面' },  
  { threeDIndex: 7, twoDNumber: 2, name: '盖子右侧' },  
  { threeDIndex: 6, twoDNumber: 9, name: '盖子后侧' },  
  { threeDIndex: 9, twoDNumber: 4, name: '盖子左面' },  
  { threeDIndex: 10, twoDNumber: 6, name: '盖子顶面' }, 
]

// 辅助函数：根据3D面索引获取2D面编号
function get2dNumberFrom3dIndex(index) {
  const mapping = faceMapping.find(m => m.threeDIndex === index)
  return mapping ? mapping.twoDNumber : null
}

// 辅助函数：根据2D面编号获取3D面索引
function get3dIndexFrom2dNumber(number) {
  const mapping = faceMapping.find(m => m.twoDNumber === number)
  return mapping ? mapping.threeDIndex : null
}

// 选中的面索引
let selectedFaceIndex = null

// 原始材质颜色 - 将所有面都改为白色
const originalBodyColors = [0xffffff, 0xffffff, 0xffffff, 0xffffff, 0xffffff, 0xffffff]
const originalLidColors = [0xffffff, 0xffffff, 0xffffff, 0xffffff, 0xffffff, 0xffffff]
const highlightColor = 0xff8800 // 高亮颜色保持不变

// 材质数组
let bodyMaterials = []
let lidMaterials = []

function createLidGeometry(width, heightForward, heightback, depth) {
  const hw = width/2, hhForward = heightForward - heightback/2, hhback = heightback/2, hd = depth/2
  const vertices = new Float32Array([
    -hw, +hhback, -hd,
    hw, +hhback, -hd,
    hw, +hhback,  hd,
    -hw, +hhback,  hd,
    -hw, -hhback, -hd,
    hw, -hhback, -hd,
    hw, -hhForward,  hd,
    -hw, -hhForward,  hd
  ])
  const indices = [
    0,1,5, 0,5,4,
    1,2,6, 1,6,5,
    2,3,7, 2,7,6,
    3,0,4, 3,4,7,
    0,3,2, 0,2,1,
    4,5,6, 4,6,7
  ]
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}
function createBodyGeometry(width, heightForward, heightback, depth) {
  const hw = width/2, hhForward = heightForward/2, hhback = heightback - heightForward/2, hd = depth/2
  const vertices = new Float32Array([
    -hw, +hhback, -hd,
    hw, +hhback, -hd,
    hw, +hhForward,  hd,
    -hw, +hhForward,  hd,
    -hw, -hhForward, -hd,
    hw, -hhForward, -hd,
    hw, -hhForward,  hd,
    -hw, -hhForward,  hd
  ])
  const indices = [
    0,1,5, 0,5,4,
    1,2,6, 1,6,5,
    2,3,7, 2,7,6,
    3,0,4, 3,4,7,
    0,3,2, 0,2,1,
    4,5,6, 4,6,7
  ]
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}
// 参数
const lidWidth = 52, lidHeightForward = 26, lidHeightback = 12, lidDepth = 22
const bodyWidth = 54, bodyHeightForward = 61, bodyHeightback = 75, bodyDepth = 22

// 初始化材质数组
function initMaterials() {
  // 确保材质数组存在且已初始化
  if (!bodyMaterials) bodyMaterials = []
  if (!lidMaterials) lidMaterials = []
  
  // 清空现有材质
  bodyMaterials.length = 0
  lidMaterials.length = 0
  
  // 创建盒身材质
  for (let i = 0; i < 6; i++) {
    bodyMaterials.push(new THREE.MeshBasicMaterial({ color: originalBodyColors[i] }))
  }
  
  // 创建盒盖材质
  for (let i = 0; i < 6; i++) {
    lidMaterials.push(new THREE.MeshBasicMaterial({ color: originalLidColors[i] }))
  }
  
  // 更新模型材质
  if (boxBody) {
    boxBody.material = bodyMaterials
  }
  if (boxLid) {
    boxLid.material = lidMaterials
  }
}

// 选中面
// 添加组件初始化状态标记
let isInitialized = false

function selectFace(faceIndex) {
  // 清除之前的选中状态
  clearSelection()
  
  if (faceIndex === null || faceIndex === undefined) return
  
  selectedFaceIndex = faceIndex
  
  // 根据面索引确定是盒身还是盒盖，添加材质存在性检查
  if (faceIndex < 6 && bodyMaterials[faceIndex]) {
    // 盒身，确保材质存在
    bodyMaterials[faceIndex].color.setHex(highlightColor)
  } else if (faceIndex >= 6 && lidMaterials[faceIndex - 6]) {
    // 盒盖，确保材质存在
    lidMaterials[faceIndex - 6].color.setHex(highlightColor)
  }
}

// 清除选中状态
function clearSelection() {
  if (selectedFaceIndex === null) return
  
  // 恢复原始颜色，添加检查确保材质数组已初始化
  if (selectedFaceIndex < 6 && bodyMaterials[selectedFaceIndex]) {
    // 盒身
    bodyMaterials[selectedFaceIndex].color.setHex(originalBodyColors[selectedFaceIndex])
  } else if (selectedFaceIndex >= 6 && lidMaterials[selectedFaceIndex - 6]) {
    // 盒盖
    lidMaterials[selectedFaceIndex - 6].color.setHex(originalLidColors[selectedFaceIndex - 6])
  }
  
  selectedFaceIndex = null
}

// 暴露clearSelection方法给父组件
defineExpose({
  clearSelection
})

// 监听selectedFace prop的变化
watch(() => props.selectedFace, (newValue) => {
  // 只有组件初始化完成后才执行
  if (!isInitialized) return
  
  if (newValue !== null && newValue !== undefined) {
    // 转换为数字类型，处理来自路由查询的字符串值
    const faceNumber = typeof newValue === 'string' ? parseInt(newValue, 10) : newValue
    const faceIndex = get3dIndexFrom2dNumber(faceNumber)
    if (faceIndex !== null) {
      selectFace(faceIndex)
    }
  } else {
    clearSelection()
  }
}, { immediate: true })

function initThree() {
  // 初始化材质
  initMaterials()
  
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(
    60,
    threeCanvas.value.clientWidth / threeCanvas.value.clientHeight,
    1,
    1000
  )
  camera.position.set(0, 0, 120)
  renderer = new THREE.WebGLRenderer({ canvas: threeCanvas.value, alpha: true, antialias: true })
  renderer.setClearColor(0x000000, 0)
  renderer.setSize(threeCanvas.value.clientWidth, threeCanvas.value.clientHeight, false)
  // 盒盖
  const lidGeometry = createLidGeometry(lidWidth, lidHeightForward, lidHeightback, lidDepth)
  lidGeometry.clearGroups()
  for (let i = 0; i < 6; i++) lidGeometry.addGroup(i * 6, 6, i)
  boxLid = new THREE.Mesh(lidGeometry, lidMaterials)
  boxLid.position.y = (lidHeightback / 2) + 1
  // 盒身
  const bodyGeometry = createBodyGeometry(bodyWidth, bodyHeightForward, bodyHeightback, bodyDepth)
  bodyGeometry.clearGroups()
  for (let i = 0; i < 6; i++) bodyGeometry.addGroup(i * 6, 6, i)
  boxBody = new THREE.Mesh(bodyGeometry, bodyMaterials)
  boxBody.position.y = -bodyHeightback + (bodyHeightForward / 2)
  // 为盒身添加黑色边框
  const bodyEdges = new THREE.EdgesGeometry(bodyGeometry)
  const bodyLine = new THREE.LineSegments(bodyEdges, new THREE.LineBasicMaterial({ color: 0x000000 }))
  boxBody.add(bodyLine)
  
  // 为盒盖添加黑色边框
  const lidEdges = new THREE.EdgesGeometry(lidGeometry)
  const lidLine = new THREE.LineSegments(lidEdges, new THREE.LineBasicMaterial({ color: 0x000000 }))
  boxLid.add(lidLine)
  
  // 组合体
  boxGroup = new THREE.Group()
  boxGroup.add(boxBody)
  boxGroup.add(boxLid)
  scene.add(boxGroup)
  // 让模型整体上移一些，使其在画布中更靠上
  boxGroup.position.y = 30;
  raycaster = new THREE.Raycaster()
  mouse = new THREE.Vector2()
  
  // 初始化完成，设置标记
  isInitialized = true
  
  // 初始化时检查是否有选中的面
  if (props.selectedFace !== null && props.selectedFace !== undefined) {
    const faceIndex = get3dIndexFrom2dNumber(props.selectedFace)
    if (faceIndex !== null) {
      selectFace(faceIndex)
    }
  }
}
function animate() {
  animationId = requestAnimationFrame(animate)
  if (!renderer) return
  boxGroup.rotation.y = targetRotationY
  boxGroup.rotation.x = targetRotationX
  renderer.render(scene, camera)
}
function onPointerDown(event) {
  isDragging = true
  if (event.touches && event.touches.length > 0) {
    lastX = event.touches[0].clientX
    lastY = event.touches[0].clientY
  } else {
    lastX = event.clientX
    lastY = event.clientY
  }
}
function onPointerMove(event) {
  if (!isDragging) return
  let x, y
  if (event.touches && event.touches.length > 0) {
    x = event.touches[0].clientX
    y = event.touches[0].clientY
  } else {
    x = event.clientX
    y = event.clientY
  }
  const deltaX = x - lastX
  const deltaY = y - lastY
  lastX = x
  lastY = y
  targetRotationY += deltaX * 0.01
  targetRotationX += deltaY * 0.01
  targetRotationX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, targetRotationX))
}
function onPointerUp() {
  isDragging = false
}
function onCanvasClick(event) {
  if (isDragging) return
  const rect = threeCanvas.value.getBoundingClientRect()
  let x, y
  if (event.touches && event.touches.length > 0) {
    x = event.touches[0].clientX
    y = event.touches[0].clientY
  } else {
    x = event.clientX
    y = event.clientY
  }
  mouse.x = ((x - rect.left) / rect.width) * 2 - 1
  mouse.y = -((y - rect.top) / rect.height) * 2 + 1
  raycaster.setFromCamera(mouse, camera)
  let intersects = raycaster.intersectObject(boxBody)
  if (intersects.length > 0) {
    const faceIndex = Math.floor(intersects[0].faceIndex / 2)
    // 获取对应的2D面编号
    const faceNumber = get2dNumberFrom3dIndex(faceIndex)
    if (faceNumber !== null) {
      // 选中点击的面
      selectFace(faceIndex)
      // 发送面点击事件
      emit('face-click', faceNumber)
    }
    return
  }
  intersects = raycaster.intersectObject(boxLid)
  if (intersects.length > 0) {
    const faceIndex = Math.floor(intersects[0].faceIndex / 2) + 6
    // 获取对应的2D面编号
    const faceNumber = get2dNumberFrom3dIndex(faceIndex)
    if (faceNumber !== null) {
      // 选中点击的面
      selectFace(faceIndex)
      // 发送面点击事件
      emit('face-click', faceNumber)
    }
    return
  }
}
function resizeRenderer() {
  if (!renderer || !threeCanvas.value) return
  const width = threeCanvas.value.clientWidth
  const height = threeCanvas.value.clientHeight
  renderer.setSize(width, height, false)
  camera.aspect = width / height
  camera.updateProjectionMatrix()
}
function resetView() {
  targetRotationX = 0
  targetRotationY = 0
  if (camera) {
    camera.position.set(0, 0, 120)
    camera.lookAt(0, 0, 0)
  }
}
onMounted(() => {
  threeCanvas.value.width = threeCanvas.value.clientWidth
  threeCanvas.value.height = threeCanvas.value.clientHeight
  initThree()
  animate()
  window.addEventListener('resize', resizeRenderer)
  threeCanvas.value.addEventListener('mousedown', onPointerDown)
  threeCanvas.value.addEventListener('mousemove', onPointerMove)
  window.addEventListener('mouseup', onPointerUp)
  threeCanvas.value.addEventListener('touchstart', onPointerDown)
  threeCanvas.value.addEventListener('touchmove', onPointerMove)
  window.addEventListener('touchend', onPointerUp)
  threeCanvas.value.addEventListener('click', onCanvasClick)
  threeCanvas.value.addEventListener('touchend', onCanvasClick)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(animationId)
  if (renderer) renderer.dispose()
  window.removeEventListener('resize', resizeRenderer)
  threeCanvas.value.removeEventListener('mousedown', onPointerDown)
  threeCanvas.value.removeEventListener('mousemove', onPointerMove)
  window.removeEventListener('mouseup', onPointerUp)
  threeCanvas.value.removeEventListener('touchstart', onPointerDown)
  threeCanvas.value.removeEventListener('touchmove', onPointerMove)
  window.removeEventListener('touchend', onPointerUp)
  threeCanvas.value.removeEventListener('click', onCanvasClick)
  threeCanvas.value.removeEventListener('touchend', onCanvasClick)
})
</script>

<style scoped>
.cigarette-box-container {
  width: 100%;
  height: 100%;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.08);
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.three-canvas {
  width: 100%;
  height: 100%;
  display: block;
  background: transparent;
  touch-action: none;
}
.reset-view-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 10;
  padding: 4px 10px;
  font-size: 13px;
  border: none;
  border-radius: 4px;
  background: #f5f5f5;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: background 0.2s;
}
.reset-view-btn:hover {
  background: #e0e0e0;
}
</style> 