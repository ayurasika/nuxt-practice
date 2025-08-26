<template>
    <div>
      <h1>Aboutページよ💁‍♀️</h1>
      <p>ここは自己紹介のページです〜</p>
      <p>名前は{{ name }}です</p>
    </div>
  </template>

<script setup lang="ts">
const route = useRoute()   // 今のURLの情報を読む手

// クエリを読む
const name = computed(() => route.path ?? 'all')

</script>
 
  
