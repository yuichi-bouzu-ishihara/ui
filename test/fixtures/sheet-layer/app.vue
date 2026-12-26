<template>
  <SheetLayer>
    <div v-for="sheet in sheets" :key="sheet" />
  </SheetLayer>
</template>

<script setup>
// 利用側と同じ形: シートの一覧をスロットに渡す（1 枚も開いていない状態）
const sheets = ref([])
</script>
