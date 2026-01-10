import {get,post} from'./ajax'
import { useUserStore } from '../stores/user'


// 获取所有机型
export function getmachinemodels() {
  return get('/machine-models')
}
// 获取历史产品缺陷和设定的产品缺陷
export function getalldefectnames() {
  return get('/defect-names-all')
}

// 获取产品牌号列表
export function getProductBrands() {
  return get('/api/product-brands')
}

// 获取缺陷案例列表
export function getDefectCases({
  modelType,        // 机型种类（包装/卷接）
  defectName,       // 缺陷名称
  faceNumber,       // 面号
  modelCategory,    // 模型类别
  filterMachine,    // 机台号
  product_brand,    // 产品牌号
  title,           // 案例标题（模糊查询）
  page = 1,        // 分页参数
  pageSize = 10    // 每页数量
} = {}) {
  return post('/defects', {
    modelType,
    defectName,
    faceNumber,
    modelCategory,
    filterMachine,
    product_brand,
    title,
    page,
    pageSize
  })
}

// 提交维修案例
export function submitRepairCase(formData) {
  const data = new FormData()
  // 添加基本信息
  data.append('type', formData.type)
  data.append('model', formData.model)
  data.append('machine', formData.machine)
  data.append('productBrand', formData.productBrand)
  data.append('defect', formData.defect)
  data.append('reason', formData.reason)
  data.append('causeType', formData.causeType)
  data.append('solution', formData.solution)
  data.append('preventiveMeasures', formData.preventiveMeasures)
  data.append('modelCategory', formData.modelCategory)
  if (formData.faceNumber !== null) {
    data.append('faceNumber', formData.faceNumber)
  }

  // 添加产品缺陷图片
  if (formData.images && formData.images.length > 0) {
    formData.images.forEach(file => {
      data.append('images', file.raw)
    })
  }

  // 添加维修情况图片
  if (formData.repairImages && formData.repairImages.length > 0) {
    formData.repairImages.forEach(file => {
      data.append('repairImages', file.raw)
    })
  }

  return post('/api/repair-case', data, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

// 获取维修案例详情
export function getRepairCaseDetail(caseId) {
  if (!caseId) {
    return Promise.reject(new Error('缺少案例ID'))
  }
  
  return post('/repair-case/detail', {
    case_id: caseId
  })
}

// 删除维修案例
export function deleteRepairCase({ case_id } = {}) {
  if (!case_id) {
    return Promise.reject(new Error('缺少案例ID'))
  }
  
  return post('/repair-case/delete', {
    case_id
  })
}

// 获取用户信息
export function getUserInfo({ username } = {}) {
  const userStore = useUserStore()
  return post('/api/user/info', { username }).then(response => {
    if (response.data.success) {
      userStore.setUserInfo(response.data.data)
    }
    return response
  })
}

// 查询案例修改记录
export function getRepairCaseModifications({ case_id } = {}) {
  if (!case_id) {
    return Promise.reject(new Error('缺少案例ID'))
  }
  return post('/api/repair-case/modifications', {
    case_id
  })
}


