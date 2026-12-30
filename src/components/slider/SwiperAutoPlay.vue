<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay, Pagination } from "swiper/modules";

import upFinger from "../../assets/upFinger.svg"

import "swiper/css";
import "swiper/css/pagination";


const props = defineProps({
  sliderStyle: Object,
  slideList: Array,
  slideCustomDelay: Array,
  from: String,
})

const emit = defineEmits(["clickBanner"])

const modules = [Autoplay, Pagination];

function onSlideChange(e) {
  if(props.slideCustomDelay) {
    const currentIndex = e.realIndex;
    const currentDelay = props.slideCustomDelay[currentIndex];
  
    // 动态更改 autoplay delay
    e.params.autoplay.delay = currentDelay;
    e.autoplay.start();
  }
}

function clickBanner(slide) {
  emit("clickBanner", slide)

}

</script>
<template>
  <swiper
    class="mySwiper"
    ref="mySwiper"
    :pagination="true"
    :modules="modules"
    :loop="slideList.length > 1"
    :autoplay="{
      delay: 2500,
      disableOnInteraction: false,
    }"
    :style="{
      width: sliderStyle?.width,
      height: sliderStyle?.height
    }"
    @slideChange="onSlideChange"
    v-if="slideList.length"
  >
    <swiper-slide v-for="slide in slideList">
      <div class="tip_click" v-if="from === 'brandInner' && slide.name" @click="clickBanner(slide)">
        <img :src="upFinger" alt="">
        <div>了解更多</div>
      </div>
      <button type="none" @click="clickBanner(slide)">
        <img :src="slide.image" alt='' :style="{
          borderRadius: sliderStyle?.border
        }" />
      </button>

    </swiper-slide>
    
  </swiper>
</template>
<style lang="scss" scoped>
.mySwiper {
  .swiper-slide {
    height: calc(100% - 48px);
    .tip_click {
      position: absolute;
      top: 50%;
      width: 100%;
      height: calc(50% - 50px);
      display: flex;
      justify-content: center;
      align-items: end;
      padding-bottom: 50px;
      font-size: 40px;
      line-height: 50px;
      color: var(--T3-color);
      background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 100%);
      img {
        width: 42px;
        height: 42px;
        margin-right: 10px;
        margin-bottom: 12px
      }
    }
    button {
      width: 100%;
      height: 100%;
      padding: 0;
      border: none;
      display: flex;
      justify-content: center;
      align-items: center;
      img {
        width: 100%;
        max-height: 100%;
      }
    }
  }
  :deep(.swiper-pagination) {
    .swiper-pagination-bullet {
      height: 16px;
      width: 16px;
      margin-right: 8px;
      margin-left: 8px;
    }
    .swiper-pagination-bullet-active {
      background-color: #777777;
    }
  }
}
</style>
