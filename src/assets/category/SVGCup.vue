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
  emit("toggleStatus", "生活便利");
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
      width="49"
      height="69"
      viewBox="0 0 49 69"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.88257 20.659L8.23967 64.3405C8.23967 66.9124 15.4527 69 24.3505 69C33.2483 69 40.4613 66.9124 40.4613 64.3405L46.7266 21.3089C40.2638 24.0046 28.7941 24.2942 24.3557 24.2942C20.1174 24.2942 9.46904 24.0309 2.88783 21.6617L2.88257 20.659ZM45.7525 9.52363L44.7627 3.10106C44.7627 1.38995 35.6227 0 24.3505 0C13.0782 0 3.93819 1.39522 3.93819 3.10633L2.94838 9.521C1.06879 10.2686 0 11.1216 0 12.0298V15.4125C0 18.3082 10.9037 20.6617 24.3505 20.6617C37.7972 20.6617 48.7009 18.3082 48.7009 15.4099V12.0271C48 10 46.7266 10 45.7525 9.52363Z"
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
