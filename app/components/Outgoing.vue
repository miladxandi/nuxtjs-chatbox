<script setup lang="ts">
defineProps({
  message: {
    type: String,
    required: true,
  }
})
</script>

<template>
  <div class="flex items-end justify-end gap-3">
    <div class="bg-gradient-to-br from-amber-400 to-amber-600 text-neutral-900 font-medium rounded-2xl rounded-br-sm px-4 py-2.5 text-sm max-w-[75%] shadow-lg shadow-amber-500/20">
      {{message}}
    </div>
  </div>
</template>

<style scoped>

</style>
