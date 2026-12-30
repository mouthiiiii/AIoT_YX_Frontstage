<script setup>
import { ref, onMounted, onUnmounted } from "vue";

import QrcodeVue from "qrcode.vue";

const props = defineProps({
  advertiseData: Object,
});

const opacity = ref(1);

// 定義滾動事件處理器
let isScrolling;
const activityTimeout = 200; // 設置一個超時時間，單位為毫秒

// 定義滾動事件處理器
const handleScroll = () => {
  opacity.value = 0.2;

  // 清除之前的計時器
  clearTimeout(isScrolling);

  // 設置一個新的計時器，當超時後執行
  isScrolling = setTimeout(() => {
    opacity.value = 1;
  }, activityTimeout);
};

// 在組件掛載後添加滾動事件監聽器
onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

// 在組件卸載前移除滾動事件監聽器
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>
<template>
  <div class="advertise-position">
    <div
      class="advertise-QRcode"
      :style="{
        opacity: opacity,
      }"
      v-if="advertiseData.booking"
    >
      <div class="ad-content">
        <div>訂位連結</div>
        <qrcode-vue
          :value="advertiseData.booking"
          :size="120"
          level="H"
          foreground="#FFFFFF"
          background="transparent"
        />
      </div>
    </div>
    <div
      class="advertise-QRcode"
      :style="{
        opacity: opacity,
      }"
      v-if="advertiseData.web"
    >
      <div class="ad-content">
        <div>官網連結</div>
        <qrcode-vue
          :value="advertiseData.web"
          :size="120"
          level="H"
          foreground="#FFFFFF"
          background="transparent"
        />
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.advertise-position {
  position: fixed;
  top: 1600px;
  right: 45px;
  display: flex;
  .advertise-QRcode {
    width: 152px;
    height: 194px;
    border-radius: 12px;
    background-color: var(--T4-color);
    box-shadow: -4px 4px 16px 0px #00000040;

    font-family: Huninn, "Noto Sans TC", sans-serif;
    font-weight: 700;
    font-size: 32px;
    color: var(--T3-color);
    display: flex;
    justify-content: center;
    align-items: end;
    margin-left: 45px;

    .ad-content {
      text-align: center;
      img {
        width: 120px;
        height: 120px;
      }
    }
  }
}
</style>
