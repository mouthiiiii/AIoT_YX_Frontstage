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
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M9.5 8.48242C9.5 6.82557 10.8431 5.48242 12.5 5.48242H87.5C89.1569 5.48242 90.5 6.82557 90.5 8.48242V53.4824C90.5 55.1393 89.1569 56.4824 87.5 56.4824H66L66.0531 56.3496C66.671 54.8049 66.8263 53.1138 66.5 51.4824H85.5V10.4824H14.5V51.4824H32.6322C32.2213 53.1073 32.3352 54.8205 32.9577 56.3767L33 56.4824H12.5C10.8431 56.4824 9.5 55.1393 9.5 53.4824V8.48242Z"
      :fill="color"
    />
    <rect
      x="19"
      y="26.4668"
      width="12"
      height="12"
      transform="rotate(-45 19 26.4668)"
      :fill="color"
    />
    <circle cx="69" cy="21.9824" r="7" :fill="color" />
    <circle cx="49.5" cy="53.4824" r="9.5" :stroke="color" stroke-width="6" />
    <path
      d="M36.7561 76.9824C29.7111 76.9824 24 82.6935 24 89.7385C24 91.5301 25.4524 92.9824 27.2439 92.9824H71.7561C73.5476 92.9824 75 91.5301 75 89.7385C75 82.6935 69.2889 76.9824 62.2439 76.9824H36.7561Z"
      :stroke="color"
      stroke-width="6"
    />
  </svg>
</template>
