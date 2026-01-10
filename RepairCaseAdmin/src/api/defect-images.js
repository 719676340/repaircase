import request from '@/utils/request'

export const getDefectImages = (params) => {
  return request({
    url: '/defect-images',
    method: 'get',
    params
  })
}

export const getDefectImage = (id) => {
  return request({
    url: `/defect-images/${id}`,
    method: 'get'
  })
}

export const addDefectImage = (data) => {
  return request({
    url: '/defect-images',
    method: 'post',
    data
  })
}

export const updateDefectImage = (id, data) => {
  return request({
    url: `/defect-images/${id}`,
    method: 'put',
    data
  })
}

export const deleteDefectImage = (id) => {
  return request({
    url: `/defect-images/${id}`,
    method: 'delete'
  })
}
