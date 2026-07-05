<script setup lang="ts">
const SKELETON = [0,0,0,0,0,0];
</script>

<template>
  <div v-for="sk in SKELETON" class="bg-white/5  rounded-2xl p-8 shadow-lg max-w-md w-full hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
    <div class="flex items-center gap-3 mb-4">
      <span class="bg-white/50 w-9 h-9 rounded-full shrink-0 animate-pulse" />
      <span class="bg-white/50 cursor-pointer w-full animate-pulse py-3 px-6 rounded-xl text-sm font-medium hover:shadow-lg active:scale-95 transition-all duration-300"/>
    </div>
    <button class="bg-white/50 w-full h-10 rounded-xl animate-pulse"/>
  </div>
</template>
