import request from '@/utils/request'

export const getProductBrands = (params) => {
  return request({
    url: '/product-brands',
    method: 'get',
    params
  })
}

export const getProductBrand = (id) => {
  return request({
    url: `/product-brands/${id}`,
    method: 'get'
  })
}

export const addProductBrand = (data) => {
  return request({
    url: '/product-brands',
    method: 'post',
    data
  })
}

export const updateProductBrand = (id, data) => {
  return request({
    url: `/product-brands/${id}`,
    method: 'put',
    data
  })
}

export const deleteProductBrand = (id) => {
  return request({
    url: `/product-brands/${id}`,
    method: 'delete'
  })
}
