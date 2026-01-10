# 优化ThreeCigaretteBox模型显示效果

## 优化需求
1. 将每个面的基础颜色改为白色
2. 为每个面添加黑色边框
3. 保持高亮颜色不变（仍为0xff8800）

## 实现方案

### 1. 修改材质颜色
- 将 `originalBodyColors` 和 `originalLidColors` 数组中的所有颜色改为白色 (0xffffff)
- 保持 `highlightColor` 不变 (0xff8800)

### 2. 添加黑色边框
- 使用 `EdgesGeometry` 创建边缘几何体
- 使用 `LineSegments` 渲染边框
- 设置边框颜色为黑色 (0x000000)

### 3. 更新材质创建逻辑
- 在 `initMaterials` 函数中应用新的颜色设置
- 在 `initThree` 函数中创建并添加边框

## 实现步骤

### 1. 修改颜色数组
```javascript
// 原始材质颜色 - 将所有面都改为白色
const originalBodyColors = [0xffffff, 0xffffff, 0xffffff, 0xffffff, 0xffffff, 0xffffff]
const originalLidColors = [0xffffff, 0xffffff, 0xffffff, 0xffffff, 0xffffff, 0xffffff]
const highlightColor = 0xff8800 // 高亮颜色保持不变
```

### 2. 在 initThree 函数中添加边框创建逻辑
```javascript
function initThree() {
  // 现有初始化代码...
  
  // 创建盒身和盒盖的边框
  const bodyEdges = new THREE.EdgesGeometry(boxBody.geometry)
  const lidEdges = new THREE.EdgesGeometry(boxLid.geometry)
  
  // 创建线条材质，设置为黑色
  const edgesMaterial = new THREE.LineBasicMaterial({ color: 0x000000 })
  
  // 创建线条网格
  const bodyLineSegments = new THREE.LineSegments(bodyEdges, edgesMaterial)
  const lidLineSegments = new THREE.LineSegments(lidEdges, edgesMaterial)
  
  // 将边框添加到对应的模型上
  boxBody.add(bodyLineSegments)
  boxLid.add(lidLineSegments)
  
  // 现有初始化代码...
}
```

### 3. 更新高亮逻辑
确保高亮逻辑保持不变，仍然使用 `highlightColor` 高亮选中的面。

## 预期效果
- 所有面的基础颜色变为白色
- 每个面都有黑色边框
- 选中的面仍然显示为黄色高亮
- 模型整体更加清晰易辨
- 与2D模型保持一致的视觉风格

## 技术细节
- 使用 `EdgesGeometry` 创建精确的边缘几何体
- 使用 `LineSegments` 渲染边框
- 保持材质和渲染逻辑的简洁性
- 确保性能不受影响

## 文件修改
- `src/components/ThreeCigaretteBox.vue`