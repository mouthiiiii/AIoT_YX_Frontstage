<script setup>
import { onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { isDemo } from '../demo/mockApi.js';

import NavigationBtn from '../components/NavigationBtn.vue';

import silhouette from "../assets/silhouette.svg"
import GifFourCircle from "../assets/anim/loading.svg"
import bgIntelligen from "../assets/background/bgIntelligen.svg"

import { getDetectedRecommendation } from '../api/apiIntelligenRecommendation';
import { useCameraStore } from "../stores/cameraStore";
import { useRecommendationStore } from '../stores/recommendationStore';

const router = useRouter()
const cameraStore = useCameraStore();
const recommendationStore = useRecommendationStore();

const backword = ref(10)
const isCameraActive = ref(false)
const isAnalyze = ref(false)
const videoDom = ref({}) // 攝像頭畫面

let countBackword // 將倒計時提前放在可被調用的作用域

async function apiGetDetectedRecommendation() {
    try {
        const response = await getDetectedRecommendation()
        recommendationStore.setList(response.data)
    } catch (err) {
        console.error(err)
    }
}

function goAnalyze() {
    isCameraActive.value = true
    cameraStore.cameraOn(videoDom.value)
    countBackword = setInterval(() => {
        if(backword.value > 1) {
            backword.value--;
        } else {
            isAnalyze.value = true;
            apiGetDetectedRecommendation()
            setTimeout(() => {
                localStorage.setItem('categoryTag', '好物推薦')
                router.push({
                    path: "/CategoryNavigation",
                    query: {
                        tag: "好物推薦"
                    }
                })
            }, 1000);
            clearInterval(countBackword)
        }
    }, 1000)
}
function goTo(path, query) {
    router.push({
        path: path,
        query: query
    })
}

onUnmounted(() => {
    clearInterval(countBackword)
    // 展示版：離開後關閉相機（稍等一下，讓最後一張照片截圖完成）
    if (isDemo) {
        const tracks = cameraStore.mediaStreamTrack
        setTimeout(() => tracks.forEach((t) => t.stop()), 1500)
    }
})

</script>
<template>
    <div class="camera">
        <div class="lens">
            <!-- 顯示鏡頭畫面 => 串 API -->
            <video class="video-dom" ref="videoDom" autoplay v-show="isCameraActive"></video>
            <img :src="bgIntelligen" alt="" v-if="!isCameraActive">
        </div>
        <div class="silhouette" v-if="!isCameraActive">
            <img :src="silhouette" alt="">
        </div>
        <div class="notice" v-if="isCameraActive && !isAnalyze">
            <div>保持雙眼直視前方且靜止不動</div>
            <div>{{ backword }} 秒後進行分析</div>
        </div>
    </div>
    <div class="intro" v-if="!isCameraActive">
        <div class="guide">請脫下口罩、帽子進行辨識</div>
        <div class="tips">感測影像不會儲存，僅供現場使用，請放心體驗</div>
        <div class="btn-wrapper">
            <button class="btn-reject" type="button" @click="goTo('/')">不同意</button>
            <button class="btn-agree" type="button" @click="goAnalyze">同意分析</button>
        </div>
    </div>
    <div class="analyzing" v-if="isAnalyze">
        <div class="header">分析中</div>
        <div class="loading-animation">
            <img :src="GifFourCircle" alt="">
        </div>
    </div>
    <NavigationBtn />
</template>
<style lang="scss" scoped>
.camera {
    width: 1080px;
    height: 1080px;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    .lens {
        position: absolute;
        z-index: 1;
        width: 1080px;
        height: 1080px;
        background-color: gray;
        overflow: hidden;
        .video-dom {
            position: absolute;
            margin-left: -180px;
            height: 1080px;
            rotate: 90deg;
        }
        img {
            width: 100%;
        }
    }
    .silhouette {
        position: relative;
        z-index: 10;
        display: flex;
        justify-content: center;
        align-items: end;
        width: 100%;
        height: 100%;
        img {
            width: 879px;
            height: 952px;
        }
    }
    .notice {
        position: relative;
        z-index: 10;
        border-radius: 12px;
        background-color: #00000066;
        height: fit-content;
        padding-top: 8px;
        padding-bottom: 8px;
        padding-left: 24px;
        padding-right: 24px;

        font-family: Huninn, "Noto Sans TC", sans-serif;
        font-weight: 500;
        font-size: 48px;
        color: var(--T3-color);
        text-align: center;
        
    }
}

.intro {
    text-align: center;
    margin-top: 40px;
    .guide {
        font-family: Huninn, "Noto Sans TC", sans-serif;
        font-weight: 700;
        font-size: 40px;
        color: #575757;
    }
    .tips {
        font-family: Huninn, "Noto Sans TC", sans-serif;
        font-weight: 700;
        font-size: 40px;
        color: var(--T4-color);
    }
    .btn-wrapper {
        margin-top: 40px;
        
        button {
            height: 90px;
            border: none;
            border-radius: 12px;
            
            padding-top: 21px;
            padding-bottom: 21px;
            padding-left: 48px;
            padding-right: 48px;
    
            font-family: "Noto Sans TC", sans-serif;
            font-weight: 900;
            font-size: 48px;
            line-height: 48px;
            color: var(--T3-color);
        }
        .btn-reject {
            background-color: var(--T4-color);
            margin-right: 20px;
        }
        .btn-agree {
            margin-left: 20px;
            background-color: var(--T1-color);
        }
    }
}

.analyzing {
    text-align: center;
    .header {
        margin-top: 40px;

        font-family: Huninn, "Noto Sans TC", sans-serif;
        font-weight: 700;
        font-size: 72px;
        color: var(--T2-color);
    }
    .loading-animation {
        margin-top: -150px;
    }
}
</style>