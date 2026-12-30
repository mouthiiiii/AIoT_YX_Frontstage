<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";

import { postInformationPage } from "../../api/apiNews";

const route = useRoute();

const title = ref(route.query.info_name);
const date = ref("");
const cover = ref("");
const position = ref("");
const detail = ref("");

async function apiPostInformationPage(params) {
  try {
    const response = await postInformationPage(params);
    console.log(response.data);
    date.value = response.data.info_time;
    cover.value = response.data.image;
    position.value = response.data.note;
    detail.value = response.data.detail;
  } catch (err) {
    console.log(err);
  }
}

onMounted(() => {
  console.log(title.value);
  apiPostInformationPage({
    info_name: title.value,
  });
});
</script>
<template>
  <div class="news-inner">
    <div class="news-inner-wrapper">
      <div class="header">
        <div class="header_date">{{ date }}</div>
        <div class="header_title">{{ title }}</div>
        <div class="header_position">{{ position }}</div>
      </div>

      <div class="content">
        <div class="content-wrapper">
          <div class="theme-img">
            <img :src="cover.url" alt="" />
          </div>

          <div class="content_intro">
            <pre v-html="detail"></pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.news-inner {
  width: 100%;
  .news-inner-wrapper {
    width: 100%;

    .header {
      width: 732px;
      margin-right: auto;
      margin-left: auto;
      margin-top: 48px;
      font-family: Huninn, "Noto Sans TC", sans-serif;
      .header_date {
        font-weight: 400;
        font-size: 40px;
        color: var(--T4-color);
      }
      .header_title {
        font-weight: 700;
        font-size: 48px;
        color: #303030;
      }
      .header_position {
        font-weight: 400;
        font-size: 32px;
        color: #303030;
      }
    }

    .content {
      width: 90%;
      display: flex;
      justify-content: center;
      height: 1400px;
      margin-top: 32px;
      margin-right: 5%;
      margin-left: 5%;
      margin-bottom: 80px;
      overflow-y: auto;
      .content-wrapper {
        width: 732px;
        padding-bottom: 180px;

        .theme-img {
          width: 100%;
          margin-bottom: 32px;
          img {
            width: 732px;
          }
        }
        .content_intro {
          pre {
            font-family: Huninn, "Noto Sans TC", sans-serif;
            font-weight: 500;
            font-size: 32px;
            color: var(--T2-color);
            white-space: pre-wrap;
            word-wrap: break-word;
            margin-top: 64px;
          }
        }
      }
    }
  }
}
</style>
