import request from '@/utils/request'

export const getRepairCases = (params) => {
  return request({
    url: '/repair-cases',
    method: 'get',
    params
  })
}

export const getRepairCase = (id) => {
  return request({
    url: `/repair-cases/${id}`,
    method: 'get'
  })
}

export const addRepairCase = (data) => {
  return request({
    url: '/repair-cases',
    method: 'post',
    data
  })
}

export const updateRepairCase = (id, data) => {
  return request({
    url: `/repair-cases/${id}`,
    method: 'put',
    data
  })
}

export const deleteRepairCase = (id) => {
  return request({
    url: `/repair-cases/${id}`,
    method: 'delete'
  })
}
