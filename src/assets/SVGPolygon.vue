<script setup>
const props = defineProps({
    color: String,
})
</script>
<template>
  <svg
    width="16"
    height="14"
    viewBox="0 0 16 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M8 14L0 0L16 1.41326e-06L8 14Z" :fill="color" />
  </svg>
</template>
