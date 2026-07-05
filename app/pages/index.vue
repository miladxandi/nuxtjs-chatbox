<template>
  <Header  :name="name??'ناشناس'"/>
  <div class="flex flex-col gap-4 px-5 py-6 flex-1 overflow-y-auto" >
    <span v-if="chat_id != null && chats_loaded" v-for="message in messages" :key="message.id" >
      <Incoming v-if="message.sender_type!=='human'" :message="message.text" />
      <Outgoing v-if="message.sender_type==='human'" :message="message.text" />
    </span>
    <span v-else >
      <ChatSelectorSkeleton v-if="chat_ids.length===0" />
      <span v-else v-for="chat in chat_ids" :key="chat.chat_id" >
        <ChatSelector :id="chat.chat_id" @select="id => { chat_id = id; console.log(chat_id) }" :message="chat.text" />
      </span>
    </span>
  </div>
  <div class="flex items-center gap-3 px-4 py-4 bg-white/5 backdrop-blur border-t border-white/10">
    <input
        v-model="message"
        type="text"
        placeholder="پیام بنویس..."
        class="flex-1 h-11 bg-white/10 text-white placeholder-neutral-400 rounded-full px-4 text-sm outline-none focus:ring-2 focus:ring-amber-400/50 transition"
    />
    <button
        @click="sendMessage"
        class="w-11 h-11 flex rotate-180 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 hover:scale-105 active:scale-95 transition shadow-lg shadow-amber-500/30"
    >
      <svg class="w-5 h-5 text-neutral-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14" />
        <path d="M13 5l7 7-7 7" />
      </svg>
    </button>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import ChatSelectorSkeleton from "~/components/SkeletonComponents/ChatSelectorSkeleton.vue";


let message = ref('');
let messages = ref([]);
let user_id = ref(useCookie("user_id"));
let chats_loaded = ref(false);
let chat_id = ref(null);
let chat_ids = ref([]);
let name = ref(null)
let age = ref(null)
let phone = ref(null)

function sendMessage() {
  messages.value.push({
    sender_type: 'human',
    text: message.value
  });

  if (user_id && user_id.value==null) {
    if (name.value==null){
      name.value = message.value;
      message.value = null;
      messages.value.push({
        sender_type: 'bot',
        text: "سن خود را وارد کنید"
      });
      return;
    }
    else if (age.value==null){
      age.value = message.value;
      message.value = null;
      messages.value.push({
        sender_type: 'bot',
        text: "شماره موبایل خود را وارد کنید"
      });
      return;
    }
    else{
      phone.value = message.value;
      message.value = null;

      fetch("http://localhost:3000/api/users", {
        method: 'POST',
        headers:{
          'Content-Type': 'application/json',
          "Accept": "application/json",
        },
        body:JSON.stringify({
          name: name.value,
          age: age.value,
          phone: phone.value,
        }),
      }).then(async res => {
        const response = await res.json();
        if (response.success) {
          messages.value.push({
            sender_type: 'bot',
            text: "ثبت نام شما با موفقیت انجام شد. هم اکنون میتوانید با پت بات هوشمند گفتگو کنید."
          });
          user_id.value = response.data.id;
          useCookie("user_id",{
            value: user_id.value
          })
        } else {
          name.value = null;
          age.value = null;
          phone.value = null;
          messages.value.push({
            sender_type: 'bot',
            text: "خطا در ثبت اطلاعات لطفا مجددا نام خود را وارد کنید"
          });
        }
      })

      return;
    }
  }
  if (message && !message.value.trim()) return;
  fetch("http://localhost:3000/api/messages", {
    method: 'POST',
    headers:{
      'Content-Type': 'application/json',
      "Accept": "application/json",
    },
    body:JSON.stringify({
      text: message.value,
      chat_id: chat_id.value,
      sender_id: user_id.value,
      sender_type: "human",
    }),
  }).then(async res => {
    const response = await res.json();
    if (response.success) {
      chat_id.value = response.data[0].chat_id;
      useCookie("chat_id",{
        value: chat_id.value
      })
      messages.value = response.data;
    }
  })
  message.value = '';
}

function getMessages(){
  fetch("http://localhost:3000/api/messages", {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      "Accept": "application/json",
      "Chat_Key": chat_id.value,
    }

  }).then(async res => {
    const response = await res.json();
    if (response.success) {
      messages.value = response.data;
    }
  })
}

function getAllChatIds(){
  fetch("http://localhost:3000/api/messages/get-all", {
    method: 'GET',
    headers: {
      "Accept": "application/json",
    }

  }).then(async res => {
    const response = await res.json();
    if (response.success) {
      chat_ids.value = response.data;
      if (chat_id.value==null && chat_ids.value.length===0) {
        chats_loaded.value = true;
        messages.value.push({
          sender_type: 'bot',
          text: "لطفا نام خود را وارد کنید."
        });
      }
    }
  })
}

function getUser(){
  if (user_id.value==null) return null;
  fetch("http://localhost:3000/api/users", {
    method: 'GET',
    headers: {
      "Accept": "application/json",
      "user_id": user_id.value,
    }

  }).then(async res => {
    const response = await res.json();
    if (response.success) {
      name.value = response.data[0].name;
    }
  })
}

setTimeout(getAllChatIds,5000)
getUser();


if (import.meta.client) {
  setInterval(()=>{
    if (chat_id.value!=null) {
      getMessages()
    }
  },10000);
}
</script>
