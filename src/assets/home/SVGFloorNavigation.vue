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
    <path
      d="M77.5 43.4824L19.1302 43.4824L10.3302 33.4824L19.1302 23.4824L77.5 23.4824L77.5 43.4824Z"
      :stroke="color"
      stroke-width="5"
    />
    <path
      d="M23.5 78.4824L81.8698 78.4824L90.6698 68.4824L81.8698 58.4824L23.5 58.4824L23.5 78.4824Z"
      :stroke="color"
      stroke-width="5"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M44 13.9824V20.9824H39V12.9824C39 10.7733 40.7909 8.98242 43 8.98242H57C59.2091 8.98242 61 10.7733 61 12.9824V20.9824H56V13.9824H44ZM39 45.9824H44V55.9824H39V45.9824ZM39 80.9824V88.9824C39 91.1916 40.7909 92.9824 43 92.9824H57C59.2091 92.9824 61 91.1916 61 88.9824V80.9824H56V87.9824H44V80.9824H39ZM56 55.9824H61V45.9824H56V55.9824Z"
      :fill="color"
    />
  </svg>
</template>
