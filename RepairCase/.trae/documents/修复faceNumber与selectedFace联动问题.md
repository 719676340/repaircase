# Fix Invalid Property Names in ThreeCigaretteBox.vue

## Current Problem
The property names `3dIndex` and `2dNumber` in the `faceMapping` array start with numbers, which is invalid JavaScript syntax. In JavaScript, property names and variable names cannot start with a digit. This is causing syntax errors and preventing the face mapping from working correctly.

## Solution
1. **Rename invalid property names** to valid identifiers
2. **Update all references** to these properties in the code
3. **Add missing functionality** (watcher, expose clearSelection)

## Implementation Steps

### 1. Rename Property Names
- Change `3dIndex` to `threeDIndex` (valid identifier, doesn't start with number)
- Change `2dNumber` to `twoDNumber` (valid identifier, doesn't start with number)

### 2. Update faceMapping Array
```javascript
const faceMapping = [
  { threeDIndex: 2, twoDNumber: 1, name: '盒身前面' },   // 3D前面 -> 2D面1
  { threeDIndex: 1, twoDNumber: 2, name: '盒身右侧' },   // 3D右侧 -> 2D面2
  { threeDIndex: 0, twoDNumber: 3, name: '盒身后面' },   // 3D后面 -> 2D面3
  { threeDIndex: 3, twoDNumber: 4, name: '盒身左侧' },   // 3D左侧 -> 2D面4
  { threeDIndex: 4, twoDNumber: 5, name: '盒身顶面' },   // 3D顶面 -> 2D面5
  { threeDIndex: 5, twoDNumber: 6, name: '盒身底面' },   // 3D底面 -> 2D面6
  { threeDIndex: 8, twoDNumber: 9, name: '盖子前面' },   // 盖子前面 -> 2D面9
  { threeDIndex: 7, twoDNumber: 10, name: '盖子右侧' },  // 盖子右侧 -> 2D面10
  { threeDIndex: 6, twoDNumber: 11, name: '盖子后侧' },  // 盖子后侧 -> 2D面11
  { threeDIndex: 9, twoDNumber: 12, name: '盖子左面' },  // 盖子左面 -> 2D面12
  { threeDIndex: 10, twoDNumber: 13, name: '盖子顶面' }, // 盖子顶面 -> 2D面13
  { threeDIndex: 11, twoDNumber: 14, name: '盖子底面' }  // 盖子底面 -> 2D面14
]
```

### 3. Update Helper Functions
```javascript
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
```

### 4. Add Watcher for selectedFace Prop
```javascript
// Watch for changes in selectedFace prop
watch(() => props.selectedFace, (newValue) => {
  if (newValue !== null && newValue !== undefined) {
    // Convert to number type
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

### 5. Expose clearSelection Method
```javascript
defineExpose({
  clearSelection
})
```

## Expected Results
- No syntax errors from invalid property names
- Face mapping works correctly
- selectedFace prop changes are detected and handled
- Parent components can call clearSelection method
- Consistent behavior with UnfoldCanvas.vue

## Files to Modify
- `src/components/ThreeCigaretteBox.vue`