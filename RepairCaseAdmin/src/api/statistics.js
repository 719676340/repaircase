import request from '@/utils/request'

export const getStatistics = () => {
  return request({
    url: '/statistics',
    method: 'get'
  })
}

export const getCasesTrend = (params) => {
  return request({
    url: '/statistics/cases/trend',
    method: 'get',
    params
  })
}

export const getDefectsDistribution = (params) => {
  return request({
    url: '/statistics/defects/distribution',
    method: 'get',
    params
  })
}
