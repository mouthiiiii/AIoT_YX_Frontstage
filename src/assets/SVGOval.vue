<script setup>
import SVGCustomerService from './banner/SVGCustomerService.vue';
import SVGFloorGuide from './banner/SVGFloorGuide.vue';
import SVGLastNews from './banner/SVGLastNews.vue';
import SVGMembersOnly from './banner/SVGMembersOnly.vue';
import SVGTrafficInfo from './banner/SVGTrafficInfo.vue';

const props = defineProps({
  theme: String
})
</script>
<template>
  <div class="oval">
    <svg
      width="115"
      height="96"
      viewBox="0 0 115 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M115 47.5C115 73.7335 89.2564 95 57.5 95C45.439 95 34.2454 91.9324 25 86.6902C22.5106 85.2786 19.6858 96.7094 17.5 95C15.1437 93.1572 13.4526 78.1515 11.5 76.0046C4.27903 68.0651 0 58.1953 0 47.5C0 21.2665 25.7436 0 57.5 0C89.2564 0 115 21.2665 115 47.5Z"
        fill="#F6AB00"
      />
    </svg>
    <SVGCustomerService class="icon" v-if="theme === '顧客服務'" />
    <SVGFloorGuide class="icon" v-if="theme === '樓層導覽'" />
    <SVGLastNews class="icon" v-if="theme === '最新消息'" />
    <SVGMembersOnly class="icon" v-if="theme === '會員專區'" />
    <SVGTrafficInfo class="icon" v-if="theme === '交通資訊'" />
  </div>
</template>
<style lang="scss" scoped>
.oval {
    position: absolute;
    margin-left: 400px;
    width: 115px;
    height: 96px;
    .icon {
      position: absolute;
      margin-left: -98px;
      margin-top: 8px;
    }
}
</style>