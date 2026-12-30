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
  emit("toggleStatus", "設計傢俱");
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
      width="58"
      height="58"
      viewBox="0 0 58 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M57.4827 54.9951L48.9661 46.4899V13.7696L44.9439 6.33638C44.6472 5.76966 44.202 5.29516 43.6565 4.96415C43.111 4.63313 42.4858 4.45818 41.8485 4.45818C41.2113 4.45818 40.5861 4.63313 40.0406 4.96415C39.495 5.29516 39.0499 5.76966 38.7532 6.33638L34.9758 13.7872V32.5021L2.99046 0.519827C2.74585 0.272001 2.43334 0.102986 2.09277 0.0343304C1.7522 -0.0343253 1.39899 0.000488728 1.07819 0.134334C0.757385 0.268179 0.483515 0.494991 0.291496 0.785853C0.0994772 1.07672 -0.00199043 1.41845 2.95842e-05 1.76749V15.9662H3.7949V18.7778H2.95842e-05V30.0243H3.7949V32.8359H2.95842e-05V44.5218H3.7949V47.3334H2.95842e-05V56.2427C2.95842e-05 56.7088 0.184276 57.1557 0.512238 57.4853C0.840199 57.8148 1.28501 58 1.74882 58H56.241C56.5884 58.002 56.9285 57.9001 57.2179 57.7071C57.5074 57.5142 57.7331 57.2389 57.8663 56.9166C57.9995 56.5942 58.0342 56.2393 57.9658 55.8971C57.8975 55.5549 57.7293 55.2408 57.4827 54.9951ZM13.9903 44.0824V28.1616L29.8518 44.0824H13.9903ZM45.4685 47.7903H38.4734V43.5201H45.4685V47.7903ZM45.4685 40.7612H38.4734V14.6482L41.866 8.02335L45.4685 14.6658V40.7612Z"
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
