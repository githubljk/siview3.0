const RedirectPage = () => import('@/views/redirect/index.vue')
const LoginPage = () => import('@/views/login.vue')
const UnauthorizedPage = () => import('@/views/exception/401.vue')
const ForbiddenPage = () => import('@/views/exception/403.vue')
const NotFoundErrorPage = () => import('@/views/exception/404.vue')
const ServerErrorPage = () => import('@/views/exception/500.vue')


const ProjectCardPage = () => import('@/views/project-card/index.vue')

const ProjectCorePage = () => import('@/layout/project-core/BaseLayout.vue')

// const ProjectRolePage = () => import('@/layout/project-core/BaseLayout.vue')
// const ProjectNodePage = () => import('@/layout/project-core/BaseLayout.vue')
// const MainLayout = () => import('@/layout/MainLayout.vue');
// const AppLayout = () => import('@/layout/AppLayout.vue');
// const AdminLayout = () => import('@/layout/AdminLayout.vue');
// const ProjectLayout = () => import('@/layout/ProjectLayout.vue');

const LayoutMap = new Map<string, () => Promise<typeof import('*.vue')>>()
// LayoutMap.set('MainLayout', MainLayout);
// LayoutMap.set('AdminLayout', AdminLayout);
// LayoutMap.set('ProjectLayout', ProjectLayout);
// LayoutMap.set('AppLayout', AppLayout);

export {
  LayoutMap,
  RedirectPage,
  UnauthorizedPage,
  ForbiddenPage,
  NotFoundErrorPage,
  ServerErrorPage,
  LoginPage,
  ProjectCardPage,
  ProjectCorePage,
  // ProjectRolePage,
  // ProjectNodePage
  // MainLayout,
  // AdminLayout,
  // AppLayout,
  // ProjectLayout,
}
