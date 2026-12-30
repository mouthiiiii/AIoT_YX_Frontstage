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
  emit("toggleStatus", "休閒育樂");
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
      width="66"
      height="66"
      viewBox="0 0 66 66"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_19251_4101)">
        <path
          d="M27.5 26.5C27.5 27.0523 27.0523 27.5 26.5 27.5H14.75C14.1977 27.5 13.75 27.0523 13.75 26.5V1C13.75 0.447716 14.1977 0 14.75 0H18.25C18.8023 0 19.25 0.447715 19.25 1V4.5C19.25 5.05228 19.6977 5.5 20.25 5.5H23.75C24.3023 5.5 24.75 5.05228 24.75 4.5V1C24.75 0.447715 25.1977 0 25.75 0H29.25C29.8023 0 30.25 0.447715 30.25 1V4.5C30.25 5.05228 30.6977 5.5 31.25 5.5H34.75C35.3023 5.5 35.75 5.05228 35.75 4.5V1C35.75 0.447715 36.1977 0 36.75 0H40.25C40.8023 0 41.25 0.447715 41.25 1V4.5C41.25 5.05228 41.6977 5.5 42.25 5.5H45.75C46.3023 5.5 46.75 5.05228 46.75 4.5V1C46.75 0.447715 47.1977 0 47.75 0H51.25C51.8023 0 52.25 0.447715 52.25 1V26.5C52.25 27.0523 51.8023 27.5 51.25 27.5H39.5C38.9477 27.5 38.5 27.0523 38.5 26.5V19.25C38.5 16.2113 36.0387 13.75 33 13.75C29.9613 13.75 27.5 16.2113 27.5 19.25V26.5ZM61.5 24.75C60.9477 24.75 60.5 25.1977 60.5 25.75V32C60.5 32.5523 60.0523 33 59.5 33H6.5C5.94771 33 5.5 32.5523 5.5 32V25.75C5.5 25.1977 5.05228 24.75 4.5 24.75H1C0.447715 24.75 0 25.1977 0 25.75V57.75C0 66 0 66 4.5485 66H23.75C24.3023 66 24.75 65.5523 24.75 65V52.25C24.75 47.6932 28.4433 44 33 44C37.5568 44 41.25 47.6932 41.25 52.25V65C41.25 65.5523 41.6977 66 42.25 66H61.4515C66 66 66 66 66 61.4515V25.75C66 25.1977 65.5523 24.75 65 24.75H61.5Z"
          :fill="buttonStyle.color"
        />
      </g>
      <defs>
        <clipPath id="clip0_19251_4101">
          <rect width="66" height="66" fill="white" />
        </clipPath>
      </defs>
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
