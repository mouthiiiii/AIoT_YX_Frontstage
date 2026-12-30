<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router"
import Theme from "../../components/Theme.vue";

import AppDownload from "../../assets/AppDownload.svg"

import { getListMembersInfo } from "../../api/apiMemberArea";

const router = useRouter()

const pageTheme = "會員專區";

const eventList = ref([])

const title = ref(pageTheme);

function getTitle(item) {
  // 從子元件 Theme.vue 撈取資料
  title.value = item;
}
function goTo(path, query) {
    router.push({
        path: path,
        query: query
    })
}

onMounted(async() => {
  try {
    const response = await getListMembersInfo()
    eventList.value = response.data.sort((a, b) => a.info_original_rank - b.info_original_rank)
  } catch (error) {
    console.error(error)
  }
})
</script>
<template>
  <Theme
  :pageTheme="pageTheme"
  :pageThemeSubtitle="'MEMBERS ONLY'"
  @getTitle="getTitle" />
  <div class="app_download">
    <img :src="AppDownload" alt="">
  </div>
  <div class="toolbar">
    <div class="title">{{ title }}</div>
  </div>

  <div class="info">
    <ul>
      <li
        class="event-wrapper"
        v-for="event in eventList"
        @click="goTo('/MemberArea/MemberAreaInner', event)"
      >
        <div class="event_img">
          <img :src="event.info_image.url ||event.info_image" alt="" />
        </div>
        <div class="event-info">
          <div>-</div>
          <div class="event_title">{{ event.info_name }}</div>
          <div class="event_type">{{ event.note }}</div>
        </div>
      </li>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
.app_download {
  display: flex;
  justify-content: center;
  margin-right: 48px;
  margin-left: 48px;
  padding-top: 40px;
  padding-bottom: 40px;
  border-bottom: 1px solid #898888;
}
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
      height: 175px;
      position: relative;
      z-index: 1;
      overflow: hidden;
      img {
        width: 100%;
      }
    }

    .event-info {
      position: relative;
      z-index: 2;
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
      .event_type {
        color: #303030;
        font-size: 20px;
      }
    }
  }
}
</style>
