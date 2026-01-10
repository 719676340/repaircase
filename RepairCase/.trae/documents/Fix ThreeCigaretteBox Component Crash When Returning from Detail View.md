# 修复ThreeCigaretteBox组件从详情页返回时崩溃的问题

## 当前问题
当从详情页返回首页时，ThreeCigaretteBox组件崩溃，浏览器报错：
`Cannot read properties of undefined (reading 'color')` at selectFace (ThreeCigaretteBox.vue:174:33)

## 根本原因
1. **selectFace函数缺少材质存在性检查**：
   - `selectFace`函数直接访问`bodyMaterials[faceIndex].color`或`lidMaterials[faceIndex - 6].color`
   - 没有检查材质数组或数组元素是否存在
   - 当组件从详情页返回时，watch监听器立即触发，但材质可能尚未初始化完成

2. **组件初始化顺序问题**：
   - watch监听器在组件完全初始化前就被触发
   - `bodyMaterials`和`lidMaterials`数组可能还未创建或填充

3. **缺少初始化保护机制**：
   - 没有标记组件是否已完成初始化
   - 监听器无条件执行，不管组件状态如何

## 解决方案
1. **在selectFace函数中添加材质存在性检查**
2. **添加组件初始化状态标记**
3. **在watch监听器中添加初始化检查**
4. **确保材质数组在访问前已初始化**

## 实现步骤

### 1. 在selectFace函数中添加材质存在性检查
```javascript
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
```

### 2. 添加组件初始化状态标记
```javascript
// 在组件开始处添加初始化标记
let isInitialized = false
```

### 3. 在initThree函数末尾设置初始化标记
```javascript
function initThree() {
  // 现有初始化代码...
  
  // 初始化完成，设置标记
  isInitialized = true
  
  // 初始化完成后，再次检查是否需要选中面
  if (props.selectedFace !== null && props.selectedFace !== undefined) {
    const faceNumber = typeof props.selectedFace === 'string' ? parseInt(props.selectedFace, 10) : props.selectedFace
    const faceIndex = get3dIndexFrom2dNumber(faceNumber)
    if (faceIndex !== null) {
      selectFace(faceIndex)
    }
  }
}
```

### 4. 在watch监听器中添加初始化检查
```javascript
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
```

### 5. 确保材质数组在组件开始时被初始化
```javascript
// 确保材质数组在组件开始时就被初始化
let bodyMaterials = []
let lidMaterials = []
```

## 预期效果
- 从详情页返回时，ThreeCigaretteBox组件不再崩溃
- 材质存在性检查确保安全访问
- 初始化标记防止监听器在组件准备好之前执行
- 组件初始化完成后才处理选中面

## 修复文件
- `src/components/ThreeCigaretteBox.vue`