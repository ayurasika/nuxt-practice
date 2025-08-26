// middleware/auth.global.ts
export default defineNuxtRouteMiddleware((to) => {
    const { loggedIn } = useAuth()
    console.log('[auth]', to.fullPath, 'loggedIn=', loggedIn.value)

  
    // ログインページは除外（無限ループ防止）
    if (to.path === '/login') return
  
    if (!loggedIn.value) {
      return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
    }
  })

  