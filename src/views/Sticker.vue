<script setup>
import { onUnmounted } from "vue";
import { useImageStore } from "../stores/imageStore";
import NavigationBtn from "../components/NavigationBtn.vue";

import "swiper/css";
import "swiper/css/pagination";

const imageStore = useImageStore()

onUnmounted(() => {
  imageStore.clearImageData()
})
</script>
<template>
  <div class="tips">感測影像不會儲存，僅供現場使用，請放心體驗</div>
  <router-view></router-view>
  <NavigationBtn />
</template>
<style lang="scss" scoped>
.tips {
  width: 100%;
  height: 81px;
  color: var(--T3-color);
  font-size: 40px;
  font-weight: 400;
  background-color: #f6ab00;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
