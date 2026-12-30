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
      d="M79.1654 65.9818H81.6654V63.4818V26.8151C81.6654 21.7525 77.5613 17.6484 72.4987 17.6484H27.4987C22.4361 17.6484 18.332 21.7525 18.332 26.8151V63.4818V65.9818H20.832H79.1654Z"
      :stroke="color"
      stroke-width="5"
    />
    <path
      d="M20.832 67.6484H18.332V70.1484V75.1484C18.332 80.211 22.4361 84.3151 27.4987 84.3151H72.4987C77.5613 84.3151 81.6654 80.211 81.6654 75.1484V70.1484V67.6484H79.1654H20.832Z"
      :stroke="color"
      stroke-width="5"
    />
    <rect x="25" y="24.3164" width="8.33333" height="8.33333" :fill="color" />
    <circle
      cx="50.0039"
      cy="40.9824"
      r="12.5"
      :stroke="color"
      stroke-width="5"
    />
  </svg>
</template>
