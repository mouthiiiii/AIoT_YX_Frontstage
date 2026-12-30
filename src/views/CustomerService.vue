<script setup>
import { onMounted, ref } from "vue";
import Theme from "../components/Theme.vue";
import Dialog from "../components/dialog/Dialog.vue";
import NavigationBtn from "../components/NavigationBtn.vue"

import searchIcon36 from "../assets/searchIcon36.svg"

import { postFloorMap } from "../api/apiFloorGuide";
import { getCustomerService } from "../api/apiApp";

import { useMachineLocationStore } from "../stores/machineLocationStore";

const machineLocationStore = useMachineLocationStore()

const pageTheme = "顧客服務"; // page 主題
const floor = ["B1", "1F", "2F", "3F", "4F"];
const title = ref("顧客服務"); // 預設 toolbar 標題
const btnActive = ref(""); // toolbar 右側 icon 的 toggle
const floorMap = ref(""); // 用於傳送當前點擊樓層給元件 Dialog
const activePosition = ref();
const dialogImage = ref(""); // 彈窗的圖片
const timetableOpen = ref(false); // 按鈕開關 | 公車時刻表
const customerServiceIntro = ref([]); // 顯示顧客服務內容用

async function apiPostFloorMap(params) {
  try {
    const response = await postFloorMap(params)
    floorMap.value = response.data
  } catch (err) {
    console.log(err)
  }
}

async function apiGetCustomerSrevice () {
  try {
    const response = await getCustomerService()
    customerServiceIntro.value = response.data.sort((a, b) => a.rank - b.rank)
  } catch (error) {
    console.error(error)
  }
}

function getTitle(item) {
  // 從子元件 Theme.vue 撈取資料
  title.value = item;
}

function selectFloor(floor) {
  // 顧客服務右側 icon 點擊功能
  if(floor === machineLocationStore.location) {
    activePosition.value = true
  } else {
    activePosition.value = false
  }
  if (btnActive.value !== floor) {
    // 點擊後改變 toggle 的值 > 改寫 icon 的 CSS
    // todo: 優化
    btnActive.value = floor;
  } else {
    btnActive.value = "";
  }

  apiPostFloorMap({
    floor: floor
  })
}

function closeMapModal() {
  btnActive.value = false;
}

function closeModal() {
  // 關閉 dialog
  timetableOpen.value = false;
}

function showTimetable(img) {
  // 開啟 dialog (時刻表)
  timetableOpen.value = !timetableOpen.value;
  dialogImage.value = img;
}

onMounted(() => {
  console.log(machineLocationStore.location)
  apiPostFloorMap({
    floor: "1F"
  })
  apiGetCustomerSrevice()
})
</script>

<template>
  <Dialog
    :dialogImage="dialogImage"
    :dialogStyle="{
      dialogWidth: '90%',
      imgWidth: '100%',
      marginTop: '150px',
    }"
    :tipToggle="true"
    @closeModal="closeModal"
    v-if="timetableOpen"
  />
  <Theme
    :pageTheme="pageTheme"
    :pageThemeSubtitle="'CUSTOMER SERVICE'"
    @getTitle="getTitle"
  />
  <div class="toolbar">
    <div class="title">{{ title }}</div>
    <ul class="nav-btn">
      <li v-for="item in floor">
        <div class="btn-backgournd"></div>
        <div class="btn-background_active" :class="{ active: btnActive === item }"></div>
        <button
          class="btn"
          @click="selectFloor(item)"
        >
          {{ item }}
        </button>
      </li>
    </ul>
  </div>
  <div class="info">
    <Dialog
      :dialogImage="floorMap"
      :position="activePosition"
      :dialogStyle="{
        dialogWidth: '100%',
        imgWidth: '100%',
      }"
      :tipToggle="false"
      @closeModal="closeMapModal"
      v-if="btnActive"
    />

    <div class="detail" v-for="list in customerServiceIntro">
      <div class="info-title" v-show="list.title">
        <div>{{ list.title }}</div>
      </div>
      <pre class="detail-intro" v-html="list.content" v-show="list.content"></pre>
      <div class="detail-intro">
          <button
            class="show-dialog_btn"
            @click="showTimetable(list.content_image.url)"
            v-show="list.content_image.buttonText"
          >
            <img :src="searchIcon36" alt="" />
            <div>{{ list.content_image.buttonText }}</div>
          </button>
        </div>
      <img class="intro-map" :src="list.image.url" alt="" v-show="list.image.url">
    </div>
    <NavigationBtn />
  </div>
</template>

<style lang="scss" scoped>
.toolbar {
  position: relative;
  z-index: 10;
  height: 150px;
  background-color: var(--T5-color);
  padding-right: 48px;
  padding-left: 48px;
  display: flex;
  align-items: center;

  .title {
    font-size: 64px;
    font-weight: 700;
    width: 50%;
  }

  .nav-btn {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 0;
    width: 50%;
    height: 80px;
    li {
      .btn-backgournd {
        position: absolute;
        z-index: -2;
        width: 80px;
        height: 80px;
        background-color: black;
        border-radius: 50%;
      }
      .btn-background_active {
        position: absolute;
        z-index: -1;
        width: 80px;
        height: 80px;
        border-radius: 50%;
        background-color: var(--T4-color);
        transform: scale(0);
      }
      .btn {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        border: none;
        background-color: transparent;
        margin-right: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: var(--T3-color);
        font-size: 40px;
      }
  
      .active {
        animation: zoomIn 0.5s ease forwards;
      }
        @keyframes zoomIn {
          0% {
            transform: scale(0.1);
          } 100% {
            transform: scale(1);
          }
        }
    }
  }
}

.info {
  position: relative;
  z-index: 10;
  padding-right: 48px;
  padding-left: 48px;
  padding-bottom: 80px;
  height: calc(100vh - 830px);
  overflow-y: auto;
  background-color: var(--T5-color);

  .detail {
    margin-top: 30px;

    &:first-of-type {
      margin-top: 0;
    }
    .info-title {
      display: flex;
      align-items: center;
      font-size: 40px;
      font-weight: 700;
      line-height: 40px;
      color: var(--T4-color);
      margin-top: 50px;
      margin-bottom: 10px;
      gap: 16px;

      &:first-of-type {
        margin-top: 0;
      }
    }

    pre{
      margin-top: 0;
      margin-bottom: 0;
    }
    .detail-intro {
      font-family: Huninn, "Noto Sans TC", sans-serif;
      font-size: 32px;
      font-weight: 700;
      line-height: 50px;
      white-space: pre-wrap;
      word-wrap: break-word;

      & .show-dialog_btn {
        display: flex;
        justify-content: center;
        align-items: center;
        padding-left: 24px;
        padding-right: 24px;
        width: fit-content;
        height: 80px;
        font-size: 24px;
        border-radius: 89px;
        color: var(--T3-color);
        background-color: var(--T2-color);
        img {
          margin-right: 12px;
        }
      }
    }

    .intro-map {
      width: 100%;
      margin-top: 20px;
      border-radius: 12px;
      border: 1px solid #d7d7d7;
    }
  }
}
</style>
