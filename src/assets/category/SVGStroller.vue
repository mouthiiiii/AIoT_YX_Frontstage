<script setup>
import { ref, watch } from "vue";
const props = defineProps({
  isActive: Boolean,
});
const emit = defineEmits(["toggleStatus"]);

const buttonStyle = ref({
  backgroundColor: "var(--T3-color)",
  color: "#303030",
  border: "none",
});

function toggleStatus() {
  emit("toggleStatus", "童裝/玩具");
}

watch(props, (newValue) => {
  if (newValue.isActive) {
    buttonStyle.value = {
      backgroundColor: "var(--T1-color)",
      color: "var(--T3-color)",
      border: "4px solid var(--T3-color)",
      boxShadow: "0px 0px 0px 5px var(--T1-color)",
    };
  } else {
    buttonStyle.value = {
      backgroundColor: "var(--T3-color)",
      color: "#303030",
      border: "none",
    };
  }
});
</script>
<template>
  <button class="svg-wrapper" :style="buttonStyle" @click="toggleStatus">
    <svg
      width="68"
      height="71"
      viewBox="0 0 68 71"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M39.55 0V28.4H67.95C67.95 20.8679 64.9579 13.6442 59.6318 8.31817C54.3058 2.99214 47.0821 0 39.55 0ZM61.986 49.3095C65.8528 44.3492 67.9518 38.2394 67.95 31.95H16.262L12.925 24.85H0.5V31.95H8.381C8.381 31.95 15.0905 46.3985 15.907 47.641C12.002 49.7 9.375 53.8535 9.375 58.575C9.375 61.8703 10.6841 65.0307 13.0142 67.3608C15.3443 69.6909 18.5047 71 21.8 71C28.048 71 33.231 66.385 34.083 60.35H41.467C42.319 66.385 47.502 71 53.75 71C57.0453 71 60.2057 69.6909 62.5358 67.3608C64.866 65.0307 66.175 61.8703 66.175 58.575C66.175 54.883 64.542 51.5815 61.986 49.3095ZM21.8 63.9C20.3877 63.9 19.0333 63.339 18.0347 62.3403C17.036 61.3417 16.475 59.9873 16.475 58.575C16.475 57.1627 17.036 55.8083 18.0347 54.8097C19.0333 53.811 20.3877 53.25 21.8 53.25C23.2123 53.25 24.5667 53.811 25.5653 54.8097C26.564 55.8083 27.125 57.1627 27.125 58.575C27.125 59.9873 26.564 61.3417 25.5653 62.3403C24.5667 63.339 23.2123 63.9 21.8 63.9ZM53.75 63.9C52.3377 63.9 50.9833 63.339 49.9847 62.3403C48.986 61.3417 48.425 59.9873 48.425 58.575C48.425 57.1627 48.986 55.8083 49.9847 54.8097C50.9833 53.811 52.3377 53.25 53.75 53.25C55.1623 53.25 56.5167 53.811 57.5153 54.8097C58.514 55.8083 59.075 57.1627 59.075 58.575C59.075 59.9873 58.514 61.3417 57.5153 62.3403C56.5167 63.339 55.1623 63.9 53.75 63.9Z"
        :fill="buttonStyle.color"
      />
    </svg>
  </button>
</template>
<style lang="scss" scoped>
.svg-wrapper {
  width: 115px;
  height: 115px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--T3-color);
  border-radius: 50%;
}
</style>
