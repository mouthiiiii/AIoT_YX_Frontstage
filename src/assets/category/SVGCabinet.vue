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
  emit("toggleStatus", "居家生活");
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
      width="71"
      height="50"
      viewBox="0 0 71 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M66.4525 0.839844H4.56989C2.57981 0.839844 0.951172 2.64992 0.951172 4.43984C0.951172 6.22976 2.57981 8.0384 4.56989 8.0384H5.44397V15.2384H65.6662V8.0384H66.4525C68.444 8.0384 70.0712 6.22976 70.0712 4.43984C70.0712 2.64992 68.444 0.839844 66.4525 0.839844ZM35.5112 11.6686C34.5118 11.6686 33.7025 10.8349 33.7025 9.80816C33.7025 8.78144 34.5118 7.94768 35.5112 7.94768C36.512 7.94768 37.3198 8.78144 37.3198 9.80816C37.3198 10.8349 36.512 11.6686 35.5112 11.6686ZM5.44397 29.637H65.6662V18.1198H5.44397V29.637ZM35.5112 21.8984C36.512 21.8984 37.3198 22.7307 37.3198 23.7574C37.3198 24.7856 36.512 25.6179 35.5112 25.6179C34.5118 25.6179 33.7025 24.7856 33.7025 23.7574C33.7011 22.7307 34.5118 21.8984 35.5112 21.8984ZM5.44397 39.5686V47.9408C5.44397 48.9632 5.57213 49.8013 6.56717 49.8013H13.8017C14.7968 49.8013 15.2475 48.9632 15.2475 47.9408V42.5984H55.8627V47.9408C55.8627 48.9632 56.2256 49.8013 57.2192 49.8013H64.4552C65.4473 49.8013 65.6648 48.9632 65.6648 47.9408V32.5198H5.44397V39.5686ZM35.5112 35.8491C36.512 35.8491 37.3198 36.6829 37.3198 37.7082C37.3198 38.7378 36.512 39.5672 35.5112 39.5672C34.5118 39.5672 33.7025 38.7378 33.7025 37.7082C33.7011 36.6843 34.5118 35.8491 35.5112 35.8491Z"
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
