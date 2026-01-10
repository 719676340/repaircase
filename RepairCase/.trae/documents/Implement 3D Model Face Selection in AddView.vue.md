# Implement 3D Model Face Selection in AddView.vue

## Current Issue
The ThreeCigaretteBox component in AddView.vue is missing face selection functionality. When users click on the 3D model, no event is triggered to update the form's faceNumber, unlike the UnfoldCanvas component which already has this feature.

## Solution
1. **Add face-click event listener** to ThreeCigaretteBox component
2. **Add ref for ThreeCigaretteBox** to enable clearSelection functionality
3. **Update clearSelectedFace function** to handle both 2D and 3D components
4. **Ensure consistent behavior** between 2D and 3D face selection

## Implementation Steps

### 1. Add Ref and Event Listener to ThreeCigaretteBox
```html
<ThreeCigaretteBox 
  v-if="modelCategory === '3D小盒'" 
  class="w-full h-full" 
  ref="threeCigaretteBoxRef"
  @face-click="handleFaceClick" 
/>
```

### 2. Declare ThreeCigaretteBox Ref
```javascript
const threeCigaretteBoxRef = ref()
```

### 3. Update clearSelectedFace Function
```javascript
function clearSelectedFace() {
  form.value.faceNumber = null
  unfoldCanvasRef.value?.clearSelection()
  threeCigaretteBoxRef.value?.clearSelection()
}
```

### 4. Update resetForm Function
Ensure resetForm calls clearSelectedFace to handle both components.

### 5. Verify handleFaceClick Function
The existing handleFaceClick function already updates form.faceNumber, so no changes needed there.

## Expected Results
- Users can click on 3D model faces to select them
- Selected face number is stored in form.faceNumber
- Clear selection functionality works for both 2D and 3D models
- Consistent behavior between 2D and 3D face selection

## Files to Modify
- `src/views/AddView.vue`