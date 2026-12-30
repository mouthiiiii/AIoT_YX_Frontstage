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
  emit("toggleStatus", "服飾配件");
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
      width="80"
      height="79"
      viewBox="0 0 80 79"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20.2537 36.0438L16.9621 37.8542C16.194 38.2931 15.3711 38.4028 14.4933 38.1834C13.6155 37.9639 12.9572 37.4702 12.5183 36.7021L5.93498 25.1813C5.49609 24.4132 5.38637 23.5903 5.60582 22.7125C5.82526 21.8347 6.31901 21.1764 7.08707 20.7375L26.0142 9.87502H31.7746C32.2683 9.87502 32.6666 10.0264 32.9694 10.3293C33.2723 10.6321 33.4226 11.0293 33.4204 11.5209V13.1667C33.4204 14.9771 34.0656 16.5275 35.3559 17.8178C36.6462 19.1081 38.1955 19.7522 40.0037 19.75C41.812 19.7478 43.3623 19.1038 44.6549 17.8178C45.9474 16.5319 46.5915 14.9815 46.5871 13.1667V11.5209C46.5871 11.0271 46.7385 10.6288 47.0413 10.326C47.3442 10.0231 47.7413 9.87283 48.2329 9.87502H53.9933L72.9204 20.7375C73.6885 21.1764 74.1822 21.8347 74.4017 22.7125C74.6211 23.5903 74.5114 24.4132 74.0725 25.1813L67.4892 36.7021C67.0503 37.4702 66.4051 37.9507 65.5536 38.1439C64.7022 38.337 63.8661 38.213 63.0454 37.7719L59.7537 36.1261V65.8334C59.7537 66.766 59.4377 67.5483 58.8057 68.1803C58.1737 68.8123 57.3925 69.1272 56.4621 69.125H23.5454C22.6128 69.125 21.8315 68.809 21.2017 68.177C20.5719 67.545 20.2559 66.7638 20.2537 65.8334V36.0438Z"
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
