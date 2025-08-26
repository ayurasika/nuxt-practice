// composables/useAuth.ts
export const useAuth = () => {
    // Cookieにトークンを保存（ページ更新しても維持される）
    const token = useCookie<string | null>('token', { sameSite: 'lax' })
  
    const loggedIn = computed(() => !!token.value)
  
    function login() {
      // 本番ならサーバーで発行されたトークンを入れる
      token.value = 'dummy-token'
    }
    function logout() {
      token.value = null
    }
  
    return { loggedIn, login, logout }
  }