<script setup lang="ts">
const props = defineProps({
  message: {
    type: String,
    required: true,
  },
  id: {
    type: String,
    required: true,
  }
})

const handleClick = async (id: any) => {
  console.log(id)
}
</script>

<template>
  <div class="bg-white/5 text-white rounded-2xl p-8 shadow-lg max-w-md w-full hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
    <div class="flex items-center gap-3 mb-4">
      <span class="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 shrink-0"></span>
      <p class="text-white text-base leading-relaxed">
        {{ message }}
      </p>
    </div>
    <button
        class="cursor-pointer w-full bg-gradient-to-br from-amber-400 to-amber-600 text-white py-3 px-6 rounded-xl text-sm font-medium hover:scale-[1.02] hover:shadow-lg hover:shadow-amber-500/40 active:scale-95 transition-all duration-300"
        @click="handleClick(props.id)"
    >
      کلیک کن
    </button>
  </div>
</template>
