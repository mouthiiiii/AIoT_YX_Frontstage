<script setup>
import { onMounted, ref } from "vue"
import { useRouter } from "vue-router"

import Theme from "../../components/Theme.vue";
import DialogQRCode from "../../components/dialog/DialogQRCode.vue";

import goToMobile from "../../assets/goToMobile.svg"

import { postInformation } from "../../api/apiNews";
import { postInformationQRCode } from "../../api/apiNews";
import { getLabelInput } from "../../api/apiApp";

const router = useRouter()

const optionList = ["全館活動", "品牌訊息", "特賣活動", "會員好康", "公告專區"];
const defaultOption = "全館活動";
const newsQRcodeUrl = ref('')
const eventList = ref([]);

const themeStyle = {
    optionBackgroundColor: "transparent",
    optionBorder: "2px solid var(--T3-color)",
    optionColor: "var(--T3-color)",

    activeBackgroundColor: 'var(--T3-color)',
    activeColor: 'var(--T4-color)',
    activeBoxShadow: '8px 8px 12px 0px #724A0652'
};

const title = ref("全館活動")
const btnActive = ref("");

async function apiPostInformation (params) {
  try {
    const response = await postInformation(params)
    eventList.value = response.data
    eventList.value.sort((a, b) => a.original_rank - b.original_rank)
    console.log(response.data)
  } catch (err) {
    console.log(err)
  }
}

async function apiPostInformationQRCode(params) {
  try {
    const response = await postInformationQRCode(params)
    newsQRcodeUrl.value = response.data
    console.log(newsQRcodeUrl.value)
  } catch (err) {
    console.log(err)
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

function getTitle(e) {
  // 點擊元件 option 觸發
  title.value = e
  apiPostInformation({
    tab_type: e
  })
  apiPostInformationQRCode({
    tab_type: e
  })
  closeModal();
}
function showQRCode() {
btnActive.value = !btnActive.value;
}
function closeModal() {
  btnActive.value = false;
}
function goTo(path, query) {
    router.push({
        path: path,
        query: query
    })
}

function clickPortal(event) {
  apiGetLabelInput("最新消息", event.info_name)
  goTo('/News/NewsInner', event)
}

onMounted(() => {
  apiPostInformation({
    tab_type: title.value
  })
  apiPostInformationQRCode({
    tab_type: title.value
  })
})
</script>
<template>
  <Theme
    :pageTheme="'最新消息'"
    :pageThemeSubtitle="'LATEST NEWS'"
    :optionList="optionList"
    :defaultOption="defaultOption"
    :themeStyle="themeStyle"
    @getTitle="getTitle"
  />
  <div class="toolbar">
    <div class="title">{{ title }}</div>
    <ul class="nav-btn">
        <li>
            <div class="btn-backgournd"></div>
            <div class="btn-background_active" :class="{ active: btnActive }"></div>
            <button
             class="btn"
             type="button"
             @click="showQRCode">
                <img :src="goToMobile" alt="" style="padding-right: 8px;">
            </button>
            <div class="nav-intro" :class="{ active_text: btnActive }">手機觀看</div>
        </li>
    </ul>
  </div>
  <div class="info">
    <DialogQRCode :dialogImage="newsQRcodeUrl" :dialogInfo="'掃描QR code使用手機觀看最新消息'" @closeModal="closeModal" v-if="btnActive" />
    <ul>
      <!-- <li class="event-wrapper" v-for="event in eventList" @click="goTo('/News/NewsInner', event)"> -->
      <li class="event-wrapper" v-for="event in eventList" @click="clickPortal(event)">
        <div class="event_img">
          <img :src="event.info_image.url" alt="">
        </div>
        <div class="event-info">
          <div class="event_date">{{ event.info_time }}</div>
          <div class="event_title">{{ event.info_name }}</div>
          <div class="event_note">{{ event.note }}</div>
        </div>
      </li>
    </ul>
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
      background-color: var(--T4-color);
    }
  }
}
.info {
  margin-left: 32px;
  margin-right: 32px;
  margin-bottom: 64px;
  .event-wrapper {
    width: 312px;
    height: 281px;
    border-radius: 6px;
    overflow: hidden;
    box-shadow: -4px 4px 16px 0px #5757574D;
    display: inline-block;
    margin: 10px;
    .event_img {
      width: 100%;
      max-height: 175px;
      img {
        width: 100%;
      }
    }

    .event-info {
      font-family: Huninn, "Noto Sans TC", sans-serif;
      font-weight: 400;
      background-color: var(--T3-color);
      height: 105px;
      text-align: start;
      padding-left: 12px;
      padding-right: 12px;
      
      .event_date {
        padding-top: 12px;
        color: var(--T4-color);
        font-size: 20px;

      }
      .event_title {
        color: #303030;
        font-size: 24px;
        width: 280px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-top: -8px;

      }
      .event_note {
        color: #C4C4C4;
        font-size: 20px;
      }
    }
  }
}
</style>
