import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

// 路由
const routes: RouteRecordRaw[] = [
    // 根路径
    {
        path: '/',
        name: 'index',
        component: () => import('./App.vue'),
        meta: {
            title: 'DevOps Center',
        }
    },
];

// 创建路由
const router = createRouter({
    history: createWebHistory(),
    routes
});

// 修改页面的标题
router.beforeEach((to) => {
    if (to.meta.title) {
        document.title = to.meta.title as string;
    }
});

// 使用路由
export default router;