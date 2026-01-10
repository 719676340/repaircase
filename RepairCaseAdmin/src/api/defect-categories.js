import request from '@/utils/request'

export const getDefectCategories = (params) => {
  return request({
    url: '/defect-categories',
    method: 'get',
    params
  })
}

export const getDefectCategory = (id) => {
  return request({
    url: `/defect-categories/${id}`,
    method: 'get'
  })
}

export const addDefectCategory = (data) => {
  return request({
    url: '/defect-categories',
    method: 'post',
    data
  })
}

export const updateDefectCategory = (id, data) => {
  return request({
    url: `/defect-categories/${id}`,
    method: 'put',
    data
  })
}

export const deleteDefectCategory = (id) => {
  return request({
    url: `/defect-categories/${id}`,
    method: 'delete'
  })
}
