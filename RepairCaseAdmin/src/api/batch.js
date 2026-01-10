import request from '@/utils/request'

export const batchDelete = (data) => {
  return request({
    url: '/batch/delete',
    method: 'delete',
    data
  })
}

export const batchExport = (data) => {
  return request({
    url: '/batch/export',
    method: 'post',
    data
  })
}
