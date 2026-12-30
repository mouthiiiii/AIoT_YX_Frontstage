<script setup>
import SwiperAutoPlay from "../components/slider/SwiperAutoPlay.vue";

import { ref, markRaw, onMounted, reactive } from "vue";
import { useRouter } from "vue-router";

import SVGLatestNews from "../assets/home/SVGLatestNews.vue";
import SVGFloorNavigation from "../assets/home/SVGFloorNavigation.vue";
import SVGCategoryNavigation from "../assets/home/SVGCategoryNavigation.vue";
import SVGIntelligenRecommendation from "../assets/home/SVGIntelligenRecommendation.vue";
import SVGCustomerService from "../assets/home/SVGCustomerService.vue";
import SVGMemberArea from "../assets/home/SVGMemberArea.vue";
import SVGTrafficInformation from "../assets/home/SVGTrafficInformation.vue";
import SVGStickerMachine from "../assets/home/SVGStickerMachine.vue";
import bgHomeBottom from "../assets/background/bgHomeBottom.svg";

import { getGetBanners } from "../api/apiHome";
import { getLabelInput } from "../api/apiApp";

const router = useRouter();

// 按鈕初始陰影
const boxShadowInit =
  "-12px -12px 12px 0px #FFFFFF,12px 12px 12px 0px #39333429,4px 4px 2px 0px #FFFFFF inset,-4px -4px 4px 0px #39333440 inset";
// 按鈕按下後陰影
const boxShadowChange =
  "6px 6px 5px 0px #39333466 inset, -4px -4px 4px 0px #39333440 inset";

const slideList = ref([]);
const slideCustomDelay = ref([]);

const portal = reactive([
  // markRaw : 避免引入的元件成為響應式對象
  {
    icon: markRaw(SVGLatestNews),
    name: "最新消息",
    path: "/News",
    style: {
      color: "var(--T2-color)",
      boxShadow: boxShadowInit,
      background: "",
    },
  },
  {
    icon: markRaw(SVGFloorNavigation),
    name: "樓層導覽",
    path: "/FloorGuide",
    style: {
      color: "var(--T2-color)",
      boxShadow: boxShadowInit,
      background: "",
    },
  },
  {
    icon: markRaw(SVGCategoryNavigation),
    name: "品牌導覽",
    path: "/CategoryNavigation",
    style: {
      color: "var(--T2-color)",
      boxShadow: boxShadowInit,
      background: "",
    },
  },
  {
    icon: markRaw(SVGIntelligenRecommendation),
    name: "好物推薦",
    path: "/IntelligenRecommendation",
    style: {
      color: "var(--T2-color)",
      boxShadow: boxShadowInit,
      background: "",
    },
  },
  {
    icon: markRaw(SVGCustomerService),
    name: "顧客服務",
    path: "/CustomerService",
    style: {
      color: "var(--T2-color)",
      boxShadow: boxShadowInit,
      background: "",
    },
  },
  {
    icon: markRaw(SVGMemberArea),
    name: "會員專區",
    path: "/MemberArea",
    style: {
      color: "var(--T2-color)",
      boxShadow: boxShadowInit,
      background: "",
    },
  },
  {
    icon: markRaw(SVGTrafficInformation),
    name: "交通資訊",
    path: "/TrafficInfo",
    style: {
      color: "var(--T2-color)",
      boxShadow: boxShadowInit,
      background: "",
    },
  },
  {
    icon: markRaw(SVGStickerMachine),
    name: "拍貼機",
    path: "/Sticker",
    style: {
      color: "var(--T2-color)",
      boxShadow: boxShadowInit,
      background: "",
    },
  },
]);

async function apiGetGetBanners() {
  try {
    const response = await getGetBanners({
      standby: 0,
    });
    slideCustomDelay.value = []
    const sortResponse = response.data.sort((a, b) => a.rank - b.rank)
    sortResponse.forEach((e, index) => {
      slideList.value[index] = {
        name: e.info_name,
        image: e.image,
      };
      slideCustomDelay.value.push(e.play_times * 1000);
    });
  } catch (err) {
    console.error(err);
  }
}

async function apiGetLabelInput(location, labels) {
  try {
    const response = await getLabelInput({
      location: location,
      labels: labels
    })
    console.log(response.data)
  } catch (error) {
    console.error(error)
  }
}

/**
 * 主頁的按鈕點擊更改樣式用 JS 控制
 * 原因： CSS 的 :active 會比 JS 延遲一點
 * 這頁的 icon 是 svg 顏色只能用 JS 控制
 * => 按鈕的點擊效果全由 JS 控制
 */
function touchNav(e, status) {
  switch (status) {
    case "start":
      e.style.color = "var(--T3-color)";
      e.style.boxShadow = boxShadowChange;
      e.style.background = "var(--T4-color)";
      break;
    case "end":
      e.style.color = "var(--T2-color)";
      e.style.boxShadow = boxShadowInit;
      e.style.background = "";
      break;
  }
}

function clickNav(path, nav) {
  console.log(nav.name)
  apiGetLabelInput('首頁', nav.name)
  goTo(path)
}

function emitClickBanner(e) {
  apiGetLabelInput('首頁', e.name)
  goTo("/News/NewsInner", {
    info_name: e.name
  });
}
function goTo(path, query) {
  router.push({
    path: path,
    query: query,
  });
}

onMounted(() => {
  apiGetGetBanners();
});
</script>

<template>
  <SwiperAutoPlay
    :slideList="slideList"
    :slideCustomDelay="slideCustomDelay"
    :sliderStyle="{
      width: '100%',
      height: '656px',
    }"
    @clickBanner="emitClickBanner"
  />
  <div class="home">
    <ul class="portal">
      <li class="nav" v-for="nav in portal">
        <button
          class="nav_link"
          @click="clickNav(nav.path, nav)"
          @mousedown="touchNav(nav, 'start')"
          @mouseup="touchNav(nav, 'end')"
          @touchstart="touchNav(nav, 'start')"
          @touchend="touchNav(nav, 'end')"
          :style="nav.style"
        >
          <div>
            <component :is="nav.icon" :color="nav.style.color" />
          </div>
          <div
            :style="{
              color: nav.style.color,
            }"
          >
            {{ nav.name }}
          </div>
        </button>
      </li>
    </ul>
    <div class="bottom-background">
      <img :src="bgHomeBottom" alt="" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home {
  width: 100%;
  display: flex;
  justify-content: center;

  .portal {
    width: 980px;
    height: 460px;
    .nav {
      width: 200px;
      aspect-ratio: 1/1;
      margin-left: calc((980px - 200px * 4) / 8 - 1px);
      margin-right: calc((980px - 200px * 4) / 8 - 1px);
      margin-bottom: 35px;
      margin-top: 35px;
      border-radius: 12px;
      display: inline-block;

      .nav_link {
        width: 200px;
        height: 200px;
        padding: 0;
        border: 1.75px solid #c1c1c1;
        border-radius: 12px;
        font-size: 36px;
      }
    }
  }

  .bottom-background {
    position: absolute;
    z-index: 1;
    bottom: 0;
    width: 100%;
    display: flex;
    align-items: end;
    img {
      width: 100%;
      user-select: none;
    }
  }
}
</style>
