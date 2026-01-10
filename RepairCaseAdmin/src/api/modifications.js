import request from '@/utils/request'

export const getModifications = (params) => {
  return request({
    url: '/modifications',
    method: 'get',
    params
  })
}

export const getModification = (id) => {
  return request({
    url: `/modifications/${id}`,
    method: 'get'
  })
}

export const addModification = (data) => {
  return request({
    url: '/modifications',
    method: 'post',
    data
  })
}

export const updateModification = (id, data) => {
  return request({
    url: `/modifications/${id}`,
    method: 'put',
    data
  })
}

export const deleteModification = (id) => {
  return request({
    url: `/modifications/${id}`,
    method: 'delete'
  })
}
