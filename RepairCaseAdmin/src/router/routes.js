export const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login/index.vue'),
    meta: { requiresAuth: false, title: '登录' }
  },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/dashboard'
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard/index.vue'),
        meta: { title: '数据看板' }
      },
      {
        path: 'machine-models',
        name: 'MachineModels',
        component: () => import('@/views/MachineModels/index.vue'),
        meta: { title: '机台型号管理' }
      },
      {
        path: 'product-brands',
        name: 'ProductBrands',
        component: () => import('@/views/ProductBrands/index.vue'),
        meta: { title: '产品牌号管理' }
      },
      {
        path: 'defect-categories',
        name: 'DefectCategories',
        component: () => import('@/views/DefectCategories/index.vue'),
        meta: { title: '缺陷特征管理' }
      },
      {
        path: 'repair-cases',
        name: 'RepairCases',
        component: () => import('@/views/RepairCases/index.vue'),
        meta: { title: '维修案例管理' }
      },
      {
        path: 'defect-images',
        name: 'DefectImages',
        component: () => import('@/views/DefectImages/index.vue'),
        meta: { title: '缺陷图片管理' }
      },
      {
        path: 'modifications',
        name: 'Modifications',
        component: () => import('@/views/Modifications/index.vue'),
        meta: { title: '修改记录管理' }
      }
    ]
  }
]
