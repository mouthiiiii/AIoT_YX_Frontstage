<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Swiper, SwiperSlide } from "swiper/vue";

import frame001 from "../../assets/frame/frame001.png"
import frame002 from "../../assets/frame/frame002.png"
import frame003 from "../../assets/frame/frame003.png"
import frame004 from "../../assets/frame/frame004.png"
import frame005 from "../../assets/frame/frame005.png"
import frame006 from "../../assets/frame/frame006.png"

import "swiper/css";
import "swiper/css/pagination";

import photo from "../../assets/photo.svg";
const router = useRouter()

const modules = []

const currentIndex = ref(1);

const slideList = [
  {
    img: frame001,
    photoNum: 1,
    frameStyle: 'ver',
  },
  {
    img: frame002,
    photoNum: 1,
    frameStyle: 'ver',
  },
  {
    img: frame003,
    photoNum: 2,
    frameStyle: 'square',
  },
  {
    img: frame004,
    photoNum: 3,
    frameStyle: 'hor',
  },
  {
    img: frame005,
    photoNum: 4,
    frameStyle: 'ver',
  },
  {
    img: frame006,
    photoNum: 4,
    frameStyle: 'ver',
  },
]

function activeIndexChange(e) {
  currentIndex.value = e.realIndex + 1;
}

function goTo(path, query) {
  router.push({
    path: path,
    query: query
  })
}
</script>
<template>
<div class="header">
    <div class="title">
      <img :src="photo" alt="" />
      <div>拍貼機</div>
    </div>
    <div class="info">選&nbsp;&nbsp;擇&nbsp;&nbsp;相&nbsp;&nbsp;框</div>
  </div>
  <div class="slider">
    <div class="swiper-title">選擇 {{ currentIndex }} 號相框</div>
    <div class="action-buttons">
      <button class="btn bg-cancel" type="button" @click="goTo('/')">取消</button>
      <button class="btn bg-confirm" type="button" @click="goTo('/Sticker/TakePhoto', {
        photoNum: slideList[currentIndex-1].photoNum,
        frameStyle: slideList[currentIndex-1].frameStyle,
        img: slideList[currentIndex-1].img
      })">確認</button>
    </div>
    <swiper
      class="my-swiper"
      :slidesPerView="2"
      :centeredSlides="true"
      :modules="modules"
      :loop="true"
      @activeIndexChange="activeIndexChange"
      v-if="slideList.length"
    >
      <swiper-slide v-for="slide in slideList"> 
        <img :src="slide.img" alt="">
      </swiper-slide>
    </swiper>
  </div>
</template>
<style lang="scss" scoped>
.header {
  width: 100%;
  height: 190px;
  color: var(--T2-color);
  background-color: var(--T5-color);
  margin-top: 25px;
  text-align: center;
  .title {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 64px;
    img {
      width: 82px;
      height: 86px;
      margin-right: 15px;
    }
  }
  .info {
    margin-top: 20px;
    font-size: 36px;
    font-weight: 500;
    font-family: Huninn, "Noto Sans TC", sans-serif;
  }
}
.slider {
  height: 1444px;
  background-color: var(--T3-color);
  text-align: center;
  .swiper-title {
    font-size: 64px;
    color: var(--T1-color);
    padding-top: 60px;
  }
  .action-buttons {
    position: absolute;
    z-index: 9999;
    width: 100%;
    margin-top: 900px;
    .btn {
      width: 192px;
      height: 90px;
      border: none;
      border-radius: 12px;
      color: var(--T3-color);
      font-size: 48px;
    }
    .bg-cancel {
      background-color: var(--T4-color);
    }
    .bg-confirm {
      background-color: var(--T1-color);
      margin-left: 45px;
    }
  }
  .my-swiper {
    height: 1200px;
    padding-top: 60px;
    .swiper-slide {
      width: 430px;
      height: 765px;
      transform: scale(0.9);
      transition: transform 0.3s;
      img {
        max-width: 100%;
        max-height: 100%;
        box-shadow: 0px 5px 10px 0px #0000004D;

      }
    }
    .swiper-slide-active {
      transform: scale(1);
    }
  }
}
</style>