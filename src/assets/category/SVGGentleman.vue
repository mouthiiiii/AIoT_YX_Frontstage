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
  emit("toggleStatus", "男性商品");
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
      width="50"
      height="61"
      viewBox="0 0 50 61"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.7041 12.2C12.7041 8.96436 13.9894 5.86124 16.2774 3.5733C18.5653 1.28535 21.6684 0 24.9041 0C28.1397 0 31.2428 1.28535 33.5308 3.5733C35.8187 5.86124 37.1041 8.96436 37.1041 12.2C37.1041 15.4356 35.8187 18.5388 33.5308 20.8267C31.2428 23.1146 28.1397 24.4 24.9041 24.4C21.6684 24.4 18.5653 23.1146 16.2774 20.8267C13.9894 18.5388 12.7041 15.4356 12.7041 12.2ZM41.1748 28.4667H38.9259L26.2745 54.1517L31.0041 30.5L24.9041 24.4L18.8041 30.5L23.5336 54.1517L10.8822 28.4667H8.62927C0.5 28.4667 0.5 33.9323 0.5 40.6667V61H49.3V40.6667C49.3 33.9323 49.3 28.4667 41.1707 28.4667H41.1748Z"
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
