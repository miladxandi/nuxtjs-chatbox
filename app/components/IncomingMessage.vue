<script setup lang="ts">
import remarkHtml from 'remark-html'
import remarkParse from 'remark-parse'
import {unified} from 'unified'
const props = defineProps({
  message: {
    type: String,
    required: true,
  }
})
props.message = await unified()
    .use(remarkParse)
    .use(remarkHtml)
    .process(props.message)
</script>

<template>
  <div class="flex items-end gap-3">
    <span class="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 shrink-0"></span>
    <div class="bg-white/10 backdrop-blur text-neutral-100 rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm max-w-[75%] shadow-lg">
      {{message }}
    </div>
  </div>
</template>

<style scoped>

</style>
