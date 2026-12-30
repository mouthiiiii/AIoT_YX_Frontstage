<script setup>
const props = defineProps({
  color: String,
});
</script>
<template>
  <svg
    width="100"
    height="101"
    viewBox="0 0 100 101"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="15.0039"
      y="15.1484"
      width="70.8333"
      height="50.8333"
      rx="7.5"
      :stroke="color"
      stroke-width="5"
    />
    <line
      x1="15.8359"
      y1="49.3164"
      x2="84.1693"
      y2="49.3164"
      :stroke="color"
      stroke-width="10"
    />
    <path
      d="M50.0026 79.3158L33.3359 88.0658V68.4824H66.6693V88.0658L50.0026 79.3158Z"
      :fill="color"
      :stroke="color"
      stroke-width="0.833333"
    />
  </svg>
</template>
