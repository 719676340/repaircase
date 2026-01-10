import request from '@/utils/request'

export const getMachineModels = (params) => {
  return request({
    url: '/machine-models',
    method: 'get',
    params
  })
}

export const getMachineModel = (id) => {
  return request({
    url: `/machine-models/${id}`,
    method: 'get'
  })
}

export const addMachineModel = (data) => {
  return request({
    url: '/machine-models',
    method: 'post',
    data
  })
}

export const updateMachineModel = (id, data) => {
  return request({
    url: `/machine-models/${id}`,
    method: 'put',
    data
  })
}

export const deleteMachineModel = (id) => {
  return request({
    url: `/machine-models/${id}`,
    method: 'delete'
  })
}
