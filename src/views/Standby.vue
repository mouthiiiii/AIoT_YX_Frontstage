<script setup>
import { onMounted, ref } from "vue"
import { useRouter } from "vue-router"
import startTour from "../assets/startTour.svg"
import { Swiper, SwiperSlide } from "swiper/vue"
import { Autoplay, EffectCards } from "swiper/modules"

import "swiper/css"
import "swiper/css/effect-cards"

import { getGetBanners } from "../api/apiHome"

const modules = [Autoplay, EffectCards]

const router = useRouter()

const standbySwiper = ref(null)
const slideList = ref([])
const slideCustomDelay = ref([])

async function apiGetGetBanner () {
    try {
        const response = await getGetBanners({
            standby: 1
        })
        const sortResponse = response.data.sort((a, b) => a.standby_rank - b.standby_rank)
        sortResponse.forEach((e) => {
            slideList.value = [...slideList.value, {
                src: e.image,
                type: e.play_type
            }]
            slideCustomDelay.value.push(e.play_times_standby * 1000)
        })
    } catch(error) {
        console.error(error)
    }
}
function onSlideChange(e) {
    const currentIndex = e.realIndex;
    const currentDelay = slideCustomDelay.value[currentIndex];
  
    // 动态更改 autoplay delay
    e.params.autoplay.delay = currentDelay;
    e.autoplay.start();

    // 暫停所有視頻
    const allVideos = document.querySelectorAll('video');
    allVideos.forEach(video => {
        video.pause();
        video.currentTime = 0;
    });

    // 播放當前視頻
    const activeVideo = document.getElementById(`video${currentIndex}`);
    if (activeVideo) {
        activeVideo.play();
    }
}
function goTo(path) {
    router.push(path)
}

onMounted(() => {
    apiGetGetBanner()
})
</script>
<template>
    <div class="standby">
        <div class="active-theme">
            <swiper
            class="mySwiper"
            :modules="modules"
            :loop="true"
            :effect="'cards'"
            :autoplay="{
                delay: 2500,
                disableOnInteraction: false
            }"
            ref="standbySwiper"
            @slideChange="onSlideChange"
            v-if="slideList.length"
            >
                <swiper-slide v-for="(slide, index) in slideList">
                    <img :src="slide.src" alt="" v-if="slide.type === 'info'">
                    <div class="video-wrapper" v-if="slide.type === 'video'">
                        <video :id="'video' + index" muted>
                            <source :src="slide.src">
                        </video>
                    </div>
                </swiper-slide>
            </swiper>
        </div>
        <button class="tour_btn" @click="goTo('/')">
            <img :src="startTour" alt="" />
        </button>
    </div>
</template>
<style lang="scss" scoped>
.standby {
    background-color: var(--T5-color);
    height: 1740px;
    overflow: hidden;
    .active-theme {
        width: calc(100% - 190px);
        height: calc(100% - 325px);
        margin-left: 95px;
        margin-right: 95px;
        display: flex;
        align-items: center;
        .mySwiper {
            width: 90%;
            .swiper-slide {
                max-width: 100%;
                img {
                    max-width: 100%;
                }
            }
        }
        
        img {
            width: 100%;
            border-radius: 12px;
            box-shadow: -8px 8px 39.4px 0px #00000040;
        }
        .video-wrapper {
            width: 100%;
            aspect-ratio: 512 / 725;
            background: black;
            display: flex;
            align-items: center;
            border-radius: 12px;
            video {
                width: 100%;
                box-shadow: -8px 8px 39.4px 0px #00000040;
            }
        }
    }
    .tour_btn {
        position: absolute;
        bottom: 0;
        width: 100%;
        border: none;
        padding: 0;
    
        img {
            width: 100%;
        }
    }

}
</style>