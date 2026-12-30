<script setup>
import { ref, watch } from "vue";
import searchIcon from "../assets/searchIcon.svg"
import SVGOval from "../assets/SVGOval.vue";

const props = defineProps({
  
  // optionList: 介面需要換頁按鈕時使用
  // themeStyle: 需要自訂義屬性時使用 ( 預設樣式參考交通資訊 )
  // hasInput: 需要 input 時填入 true ( 預設樣式參考樓層導覽 )
  pageTheme: String,
  pageThemeSubtitle: String,
  title: String,
  optionList: Array,
  themeBackground: String,
  defaultOption: String,
  themeStyle: Object,
  hasInput: Boolean,
  defaultInputValue: String,
  iconPositionY: String,
});

const emit = defineEmits(["getTitle", "getFilter"]);

const title = ref("");
const isActive = ref(props.defaultOption);
const brandFilter = ref(props.defaultInputValue)


function selectOption(item) {
  title.value = item;
  emit("getTitle", item);
  isActive.value = item;
}

function searchBrand(filter) {
  emit("getFilter", filter)
}

watch(props, (newValue) => {
  brandFilter.value = newValue.defaultInputValue
  console.log(brandFilter.value)
})
</script>
<template>
  <div class="theme">
    <div class="banner">
      <img class="theme_image" :src="themeBackground" alt="" />
      <div class="title">
        <SVGOval :theme="pageTheme" :style="{
          marginTop: iconPositionY || '-150px'
        }" />
        <div>
          {{ pageTheme }}
          <div class="subtitle" v-if="pageThemeSubtitle">{{ pageThemeSubtitle }}</div>
          <div v-if="hasInput" >
            <input type="text" v-model="brandFilter" placeholder="搜尋品牌" />
            <button class="searchBrand" @click="searchBrand(brandFilter)">
              <img :src="searchIcon" alt="">
            </button>
          </div>
        </div>
      </div>
      <ul class="option-list" :style="{
      width: themeStyle?.optionBoxWidth,
      marginBottom: themeStyle?.optionMarginBottom,
    }">
        <li v-for="item in optionList">
          <button
            :class="{ active: isActive === item }"
            class="option"
            @click="selectOption(item)"
            :style="{
              width: themeStyle?.optionWidth,
              height: themeStyle?.optionHeight,
              fontSize: themeStyle?.optionFontSize,
              padding: themeStyle?.optionPadding,
              // border: themeStyle?.optionBorder,

              // backgroundColor: isActive === item ? themeStyle?.activeBackgroundColor : themeStyle?.optionBackgroundColor,
              // color: isActive === item ? themeStyle?.activeColor : themeStyle?.optionColor,
              // boxShadow: isActive === item? themeStyle?.activeBoxShadow : 'none'
            }"
            
          >
            {{ item }}
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.theme {
  .banner {
    width: 100%;
    height: 500px;
    background-color: var(--T3-color);
    display: flex;
    justify-content: center;
    align-items: flex-end;

    .theme_image {
      position: absolute;
      top: 75px;
      z-index: 0;
      width: 100%;
    }
    .title {
      position: absolute;
      z-index: 0;
      font-size: 64px;
      width: 100%;
      height: 500px;
      text-align: center;
      // vertical-align: center;
      display: flex;
      justify-content: center;
      align-items: center;
      color: var(--T1-color);
      .subtitle {
        font-size: 36px;
        text-shadow: none;
        line-height: 18px;
      }

      input {
        font-size: 36px;
        font-family: Huninn, "Noto Sans TC", sans-serif;
        border: none;
        width: 748px;
        height: 80px;
        border-radius: 250px;
        margin-top: 50px;
        margin-bottom: 100px;
        padding-left: 36px;
        padding-right: 36px;
        box-sizing: border-box;
        border: 2px solid #BBBBBB;
        &:focus {
          border: 5px solid var(--T1-color);
        }
      }
      .searchBrand {
        position: absolute;
        margin-top: 50px;
        margin-left: -150px;
        border: none;
        background-color: transparent;
        width: 150px;
        height: 80px;
      }
    }
    .option-list {
      position: relative;
      z-index: 999;
      width: 90%;
      display: flex;
      justify-content: space-around;
      margin-bottom: 20px;

      .option {
        line-height: 20px;
        background-color: var(--T3-color);
        font-size: 32px;
        font-weight: 700;
        font-family: Huninn, "Noto Sans TC", sans-serif;
        border-radius: 12px;
        border: 2px solid #BBBBBB;
        padding-top: 30px;
        padding-bottom: 30px;
        padding-right: 20px;
        padding-left: 20px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: var(--T2-color);
        transition: color 0.5s, background-color 0.5s;
      }

      .active {
        color: var(--T3-color);
        background-color: var(--T1-color);
        box-shadow: 8px 8px 24px 0px #E5930466;
        border: none;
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
</style>
