<script setup lang="ts">
defineProps({
  name: String
})
</script>

<template>
  <div class="flex items-center gap-3 px-5 py-4 bg-white/5 backdrop-blur border-b border-white/10">
      <span class="relative w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 shrink-0 ring-2 ring-amber-300/40">
        <span class="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-neutral-900"></span>
      </span>
    <div>
      <p class="text-white font-semibold text-sm">{{ name }}</p>
      <p class="text-emerald-400 text-xs">آنلاین</p>
    </div>
  </div>
</template>

<style scoped>

</style>
