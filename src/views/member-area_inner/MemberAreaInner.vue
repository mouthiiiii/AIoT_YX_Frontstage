<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";

import { postMemberInformation } from "../../api/apiMemberArea";

const route = useRoute();

const info = ref({
  detail: "",
  image: {
    name: "",
    url: "",
  },
  info_name: ""
});

onMounted(async () => {
  try {
    const response = await postMemberInformation({
      info_name: route.query.info_name,
    });
    info.value = response.data;
  } catch (error) {
    console.error(error);
  }
});
</script>
<template>
  <div class="news-inner">
    <div class="news-inner-wrapper">
      <div class="header">
        <div class="header_title">{{ info.info_name }}</div>
        <div class="header_position">{{ info.note }}</div>
      </div>

      <div class="content">
        <div class="content-wrapper">
          <div class="theme-img">
            <img :src="info.image.url || info.image" alt="" />
          </div>

          <div class="content_intro">
            <pre v-html="info.detail" class="intro_detail"></pre>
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
          font-family: Huninn, "Noto Sans TC", sans-serif;
          font-weight: 500;
          font-size: 32px;
          color: var(--T2-color);

          // .intro-header {
          // }

          .intro_detail {
            width: 732px;
            margin-top: 64px;
            font-family: Huninn, "Noto Sans TC", sans-serif;
            font-weight: 500;
            font-size: 32px;
            color: var(--T2-color);
            white-space: pre-wrap;
            word-wrap: break-word;
          }
        }
      }
    }
  }
}
</style>
