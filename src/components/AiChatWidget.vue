<template>
  <div>
    <button class="ai-chat-btn glass" type="button" @click="isOpen = !isOpen">
      <i class="fa-solid fa-robot"></i>
    </button>

    <div class="ai-chat-window glass" :class="{ active: isOpen }">
      <div class="chat-header">
        <div class="chat-title">
          <i class="fa-solid fa-robot"></i> Aura 财富顾问
        </div>
        <button class="icon-btn text-btn" type="button" @click="isOpen = false">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div ref="messagesRef" class="chat-messages">
        <div
          v-for="message in messages"
          :key="message.id"
          class="message"
          :class="`${message.role}-message`"
        >
          <div class="message-content" v-html="message.html"></div>
        </div>
      </div>

      <div class="chat-input-area">
        <input
          v-model="draft"
          type="text"
          placeholder="输入您的问题，例如：推荐稳健型理财"
          @keydown.enter="submit"
        />
        <button class="icon-btn" type="button" :disabled="loading" @click="submit">
          <i :class="loading ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-paper-plane'"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { nextTick, ref } from 'vue';
import { initialAiMessage } from '../data/appData';
import { sendMessageToAI } from '../services/firebase';

const isOpen = ref(false);
const loading = ref(false);
const draft = ref('');
const messagesRef = ref(null);
const messages = ref([
  {
    id: 'initial',
    role: 'ai',
    html: initialAiMessage.replace(/\n/g, '<br>'),
  },
]);

function appendMessage(role, text) {
  messages.value.push({
    id: `${role}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    role,
    html: text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
  });
}

async function scrollToBottom() {
  await nextTick();
  if (messagesRef.value) {
    messagesRef.value.scrollTop = messagesRef.value.scrollHeight;
  }
}

async function submit() {
  const text = draft.value.trim();
  if (!text || loading.value) return;

  appendMessage('user', text);
  draft.value = '';
  loading.value = true;
  await scrollToBottom();

  try {
    const reply = await sendMessageToAI(text);
    appendMessage('ai', reply);
  } catch (error) {
    appendMessage('ai', `连接 AI 失败：${error.message}`);
  } finally {
    loading.value = false;
    await scrollToBottom();
  }
}
</script>
