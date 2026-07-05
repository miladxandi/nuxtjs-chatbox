<script setup lang="ts">
import { ref } from 'vue';

const message = ref('');
const chat_id = localStorage.getItem('chat_id');
const user_id = localStorage.getItem('user_id');

function sendMessage() {
  if (!user_id) {

  }
  if (!message.value.trim()) return;
  console.log('ارسال شد:', message.value);
  message.value = '';
}
</script>

<template>
  <div class="flex items-center gap-3 px-4 py-4 bg-white/5 backdrop-blur border-t border-white/10">
    <input
        v-model="message"
        type="text"
        placeholder="پیام بنویس..."
        class="flex-1 h-11 bg-white/10 text-white placeholder-neutral-400 rounded-full px-4 text-sm outline-none focus:ring-2 focus:ring-amber-400/50 transition"
    />
    <button
        @click="sendMessage"
        class="w-11 h-11 flex items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 hover:scale-105 active:scale-95 transition shadow-lg shadow-amber-500/30"
    >
      <svg class="w-5 h-5 text-neutral-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14" />
        <path d="M13 5l7 7-7 7" />
      </svg>
    </button>
  </div>
</template>

<style scoped>

</style>
