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
  emit("toggleStatus", "女性商品");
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
      width="76"
      height="75"
      viewBox="0 0 76 75"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M28.2432 6.35059L25.2695 7.8418C25.2695 12.5337 25.3867 20.7119 27.3057 27.0254C35.8457 29.1055 40.1523 29.1055 48.6924 27.0254C50.6406 20.7266 50.7285 14.3486 50.7432 7.8418L47.7549 6.35059C47.1104 7.19141 46.041 8.55371 44.5615 10.2427C43.5068 11.438 42.3936 12.6392 41.3242 13.5825C40.7969 14.0542 40.2842 14.4614 39.7715 14.7793C39.2441 15.1016 38.7314 15.3799 37.999 15.3799C37.2666 15.3799 36.7539 15.1016 36.2266 14.7793C35.7139 14.4614 35.2012 14.0542 34.6738 13.5825C33.6045 12.6392 32.4912 11.438 31.4365 10.2427C29.957 8.55371 28.8877 7.19141 28.2432 6.35059ZM26.9834 29.6475L8.89258 65.8438C8.93359 66.0049 9.00977 66.1807 9.20898 66.4004C9.50195 66.7373 10.0264 67.1475 10.7632 67.5283C12.2397 68.3193 14.5308 69.0371 17.3154 69.6084C22.8818 70.751 30.4551 71.3369 37.999 71.3369C45.543 71.3369 53.1162 70.751 58.6826 69.6084C61.4658 69.0371 63.7656 68.3193 65.2305 67.5283C65.9775 67.1475 66.4902 66.7373 66.7832 66.4004C66.9883 66.1807 67.0615 66.0049 67.1055 65.8438L49.0147 29.6475C40.5186 31.6836 35.4795 31.6836 26.9834 29.6475Z"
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
