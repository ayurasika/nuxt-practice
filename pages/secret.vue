<template>
    <h1>ひみつのページ（ログイン必須）</h1>
  </template>

<script setup>
const router = useRouter()
onMounted(() => {
  console.log('ROUTES =', router.getRoutes().map(r => r.path))
})
</script>