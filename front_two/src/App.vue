<template>
  <div>
    <h1>Front Two (Vue)</h1>
    <p>Счётчик из Front One: {{ count }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const count = ref(window.__sharedCount ?? 0)

function onUpdate(e) {
  count.value = e.detail
}

onMounted(() => window.addEventListener('counter:update', onUpdate))
onUnmounted(() => window.removeEventListener('counter:update', onUpdate))
</script>