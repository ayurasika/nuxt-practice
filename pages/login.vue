<script setup lang="ts">
const { login } = useAuth()
const route = useRoute()

async function doLogin() {
  // ここで本来はAPI認証→トークン保存
  login()

  // もともと行きたかった場所（クエリに保存済み）
  const redirect = (route.query.redirect as string) ?? '/'
  return navigateTo(redirect) // SSR安全
}
</script>

<template>
  <section style="display:grid; gap:1rem; max-width:320px">
    <h1>ログイン</h1>
    <button @click="doLogin">ログイン（ダミー）</button>
  </section>
</template>