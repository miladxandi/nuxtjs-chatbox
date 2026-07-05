<script setup lang="ts">
useHead({
  htmlAttrs:{
    dir:"rtl",
    lang:"fa",
  },
  link:[
    {type:"text/css", href:"~~/assets/main.css"},
  ]
})
</script>

<template>
  <div class="w-full h-screen shadow-2xl bg-gradient-to-b from-neutral-900 to-neutral-950 overflow-hidden flex flex-col border border-white/10">
    <NuxtPage/>
  </div>
</template>

<style scoped>

</style>
