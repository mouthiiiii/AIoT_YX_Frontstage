<script setup>
import { onMounted, ref } from "vue";
import Theme from "../components/Theme.vue";
import Dialog from "../components/dialog/Dialog.vue";
import NavigationBtn from "../components/NavigationBtn.vue";


import carIcon from "../assets/car.svg";
import motorcycleIcon from "../assets/motorcycle.svg";
import noticeIcon from "../assets/notice.svg";
import carIconActive from "../assets/active/car.svg";
import motorcycleIconActive from "../assets/active/motorcycle.svg";
import noticeIconActive from "../assets/active/notice.svg";
import bus from "../assets/bus.svg";
import searchIcon36 from "../assets/searchIcon36.svg"
import train from "../assets/train.svg";
import { postTrafficInfo } from "../api/apiApp";

const pageTheme = "交通資訊"; // page 主題
const optionList = ["停車資訊", "自行開車", "搭乘公車", "搭乘火車"];
const defaultOption = "停車資訊";
const title = ref("停車資訊"); // 預設 toolbar 標題
const btnActive = ref("car");
const dialogImage = ref(""); // 彈窗的圖片
const timetableOpen = ref(false); // 按鈕開關 | 公車時刻表
const trafficInfoDetail = ref([]); // 顯示交通資訊內容用

const parkingType = [
  {
    type: "car",
    img: carIcon,
    intro: "汽車",
  },
  {
    type: "motorcycle",
    img: motorcycleIcon,
    intro: "機車",
  },
  {
    type: "notice",
    img: noticeIcon,
    intro: "注意事項",
  },
];

const titleIcon = (traffic_type, transportation) => {
  // 對應不同主題替換標題 Icon
  const iconMap = {
    停車資訊: {
      汽車: carIconActive,
      機車: motorcycleIconActive,
      注意事項: noticeIconActive,
    },
    自行開車: carIconActive,
    搭乘公車: bus,
    搭乘火車: train,
  };

  if (traffic_type === "停車資訊" && iconMap[traffic_type][transportation]) {
    return iconMap[traffic_type][transportation];
  } else if (iconMap[traffic_type]) {
    return iconMap[traffic_type];
  }
};

async function apiPostTrafficInfo(info_type) {
  const transportaation =
    btnActive.value === "car"
      ? "汽車"
      : btnActive.value === "motorcycle"
      ? "機車"
      : btnActive.value === "notice"
      ? "注意事項"
      : null;

  trafficInfoDetail.value = []; // 陣列初始化
  try {
    const response = await postTrafficInfo({
      info_type: info_type,
    });
    response.data.forEach((e) => {
      if (e.traffic_type === "停車資訊") {
        if (e.transportation === transportaation) {
          trafficInfoDetail.value = [...trafficInfoDetail.value, e];
        }
      } else {
        trafficInfoDetail.value = response.data;
      }
    });
    console.log(trafficInfoDetail.value);
  } catch (error) {
    console.error(error);
  }
}

function getTitle(item) {
  // 從子元件 Theme.vue 撈取資料
  title.value = item;
  apiPostTrafficInfo(title.value);
}

function closeModal() {
  // 關閉 dialog
  timetableOpen.value = false;
}

function selectParkingType(item) {
  // 停車資訊右側 icon 點擊功能
  btnActive.value = item;
  apiPostTrafficInfo(title.value, btnActive.value);
  console.log(item);
}

function showTimetable(img) {
  // 開啟 dialog (時刻表)
  timetableOpen.value = !timetableOpen.value;
  dialogImage.value = img;
}

onMounted(() => {
  apiPostTrafficInfo(title.value);
});
</script>

<template>
  <!-- Bus timetable dialog | Start -->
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
  <!-- Bus timetable dialog | End -->
  <Theme
    :pageTheme="pageTheme"
    :pageThemeSubtitle="'TRAFFIC INFO.'"
    :optionList="optionList"
    :defaultOption="defaultOption"
    @getTitle="getTitle"
  />
  <div class="toolbar">
    <div class="title">{{ title }}</div>
    <ul class="nav-btn">
      <li v-for="item in parkingType" v-if="title === '停車資訊'">
        <!-- 右側按鈕 -->
        <div class="btn-backgournd"></div>
        <div class="btn-background_active" :class="{ active: btnActive === item.type }"></div>
        <button
          class="btn"
          type="button"
          @click="selectParkingType(item.type)"
        >
          <img :src="item.img" alt="" />
        </button>
        <div
          class="nav-intro"
          :class="{ active_text: btnActive === item.type }"
        >
          {{ item.intro }}
        </div>
      </li>
    </ul>
  </div>

  <div class="info">
    <div class="detail" v-for="detail in trafficInfoDetail">
      <div class="info-title" v-show="detail.title">
        <img
          :src="titleIcon(detail.traffic_type, detail.transportation)"
          alt=""
        />
        <div>{{ detail.title }}</div>
      </div>
      <pre
        class="detail-intro"
        v-html="detail.content"
        v-show="detail.content"
      ></pre>
      <div class="detail-intro">
        <button
          class="show-dialog_btn"
          @click="showTimetable(detail.content_image.url)"
          v-show="detail.content_image.buttonText"
        >
          <img :src="searchIcon36" alt="" />
          <div>{{ detail.content_image.buttonText }}</div>
        </button>
      </div>
      <img
        class="intro-map"
        :src="detail.image.url"
        alt=""
        v-show="detail.image.url"
      />
    </div>
  </div>
  <NavigationBtn />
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
    width: 50%;
    height: 80px;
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

      img {
        color: white;
      }
    }
    .nav-intro {
      width: 80px;
      text-align: center;
      position: absolute;
      margin-top: 5px;
      font-family: Huninn, "Noto Sans TC", sans-serif;
      font-weight: 500;
      font-size: 20px;
      color: var(--T2-color);
    }
    .active_text {
      color: var(--T4-color);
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
    margin-top: 25px;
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
      margin-bottom: 10px;
      gap: 16px;
    }

    & li {
      margin-left: 30px;
    }
    pre {
      margin-top: 0;
      margin-bottom: 0;
    }
    .detail-intro {
      font-size: 32px;
      font-weight: 700;
      line-height: 50px;
      font-family: Huninn, "Noto Sans TC", sans-serif;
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
      border-radius: 12px;
      border: 1px solid #d7d7d7;
    }
  }
}
</style>
