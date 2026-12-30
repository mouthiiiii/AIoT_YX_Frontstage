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
  emit("toggleStatus", "好物推薦");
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
    <div class="ai-mark">AI</div>
    <svg width="116" height="115" viewBox="0 0 116 115" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M58 14v14" stroke="#575757" stroke-width="4" stroke-linecap="round" />
      <circle cx="58" cy="13" r="5" fill="#33C2D7" />
      <rect x="24" y="28" width="68" height="50" rx="16" fill="#33C2D7" stroke="#fff" stroke-width="3" />
      <rect x="33" y="38" width="50" height="28" rx="12" fill="#fff" />
      <circle cx="47" cy="52" r="5" fill="#393334" />
      <circle cx="69" cy="52" r="5" fill="#393334" />
      <path d="M40 84h36v10a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8z" fill="#A17D3F" stroke="#fff" stroke-width="3" />
    </svg>
  </button>
</template>
<style lang="scss" scoped>
.ai-mark {
    position: absolute;
    margin-top: -80px;
    margin-left: -80px;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #01A6BA;

    font-family: "Noto Sans TC", sans-serif;
    font-weight: 700;
    font-size: 20px;
    color: var(--T3-color);
    text-shadow: 1px 1px 0px #00000040;

}
.svg-wrapper {
  width: 115px;
  height: 115px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--T3-color);
  border-radius: 50%;
  padding: 0;
}
</style>
