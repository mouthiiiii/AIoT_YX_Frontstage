<script setup>
// 文字型 Dialog => 用於同意書底部需要與用戶互動
// mask 太大需要使用 overflow: hidden 修飾畫面
import closeIcon from "../../assets/closeIcon.svg";
import tick from "../../assets/tick.svg";

const props = defineProps({
  header: String,
  infoList: Array,
  dialogImage: String,
  dialogStyle: Object,
  tipToggle: Boolean,
  toggleButton: Boolean,
});
const emit = defineEmits(["closeModal", "agreeButton"]);

function clickMask() {
  // 點擊到遮罩的訊息傳遞到父元件
  emit("closeModal");
}

function agreeButton() {
    emit("agreeButton")
}
</script>

<template>
  <div class="modal" :style="{ paddingTop: dialogStyle?.marginTop }">
    <div
      class="mask"
      @click="clickMask"
      :style="{ marginTop: '-' + dialogStyle?.marginTop }"
    ></div>
    <div class="modal-content" :style="{ width: dialogStyle?.dialogWidth }">
      <div class="header">{{ header }}</div>
      <div class="info-wrapper">
        <ul class="info-content">
          <li v-for="info in infoList">{{ info }}</li>
          <div class="consent-wrapper">
            <button type="button" @click="agreeButton">
              <img :src="tick" alt="" v-if="toggleButton" />
            </button>
            <div>我同意</div>
            <span class="T1-color">個人資料提供同意書</span
            >
          </div>
        </ul>
      </div>
      <button class="close-dialog_btn" @click="clickMask">
        <img :src="closeIcon" alt="" />
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.modal {
  position: absolute;
  z-index: 9999;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  .modal-content {
    position: absolute;
    top: 42px;
    width: 905px;
    height: 1313px;
    border-radius: 10px 10px 0 0;
    background: linear-gradient(
      to bottom,
      var(--T4-color) 0,
      var(--T4-color) 20px,
      var(--T3-color) 20px,
      var(--T3-color) 100%
    );

    .header {
      font-size: 48px;
      font-family: Huninn, "Noto Sans TC", sans-serif;
      font-weight: 700;
      color: var(--T2-color);
      width: 100%;
      display: flex;
      justify-content: center;
      margin-top: 40px;
      margin-bottom: 40px;
    }
    .info-wrapper {
      width: 100%;
      height: 1096px;
      font-family: Huninn, "Noto Sans TC", sans-serif;
      font-weight: 400;
      font-size: 32px;
      color: var(--T2-color);
      display: flex;
      justify-content: center;
      .info-content {
        width: 700px;
        padding-right: 30px;
        padding-left: 30px;
        overflow-y: scroll;
        li {
          margin-top: 45px;
          margin-bottom: 30px;
          &:first-of-type {
            margin-top: 0;
          }
        }
        .consent-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 36px;
          line-height: 36px;
          font-family: Huninn, "Noto Sans TC", sans-serif;
          padding-top: 30px;
          border-top: 1px solid #C4C4C4;

          button {
            width: 22px;
            height: 22px;
            background-color: transparent;
            margin-right: 10px;
            display: flex;
            justify-content: center;

            img {
              background-color: var(--T1-color);
              width: 18px;
              height: 18px;
            }
          }
        }
      }
    }
    .close-dialog_btn {
      position: absolute;
      top: 650px;
      right: -40px;
      width: 80px;
      height: 80px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      background-color: var(--T3-color);
      border: none;
    }
  }
  .mask {
    position: absolute;
    width: 100%;
    min-height: 1920px;
    height: 100%;
    background-color: #00000066;
  }
}
.T1-color {
  color: var(--T1-color);
}
</style>
