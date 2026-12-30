<script setup>
import { ref, watch } from "vue";

import SVGPolygon from "../assets/SVGPolygon.vue";

const props = defineProps({
  list: Array,
  dropArrowColor: String,
  datalist: Boolean,
  optionWidth: String,
});
const emit = defineEmits(["getSelectValue"]);

const selectValue = ref(props.list[0].name);
const isSelectClick = ref(false);
const activeOption = ref(props.list[0].name);
const activeOptionImg = ref(props.list[0].img);

function clickOption(e) {
  selectValue.value = e.name;
  activeOption.value = e.name;
  activeOptionImg.value = e.img;
}
function clickSelect() {
  isSelectClick.value = !isSelectClick.value;
}
watch(selectValue, (newValue) => {
  emit("getSelectValue", newValue);
});
</script>
<template>
  <div class="select" @click="clickSelect">
    <div class="active_select" v-if="!datalist">
      <img :src="activeOptionImg" alt="" v-if="activeOptionImg" />
      <div class="value">
        {{ selectValue }}
      </div>
    </div>
    <input type="text" v-model="selectValue" v-if="datalist" />
    <SVGPolygon :color="dropArrowColor" />
    <div class="position-absolute" v-if="isSelectClick">
      <ul
        class="option"
        :style="{
          width: optionWidth,
        }"
      >
        <li
          :class="{ active: activeOption === option.name }"
          v-for="option in list"
          @click="clickOption(option)"
        >
          <img :src="option.img" alt="" v-if="option.img">
          {{ option.name }}
        </li>
      </ul>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.select {
  padding-left: 20px;
  padding-right: 20px;
  font-size: 32px;
  font-family: "Noto Sans TC", sans-serif;
  font-weight: 400;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .active_select {
    display: flex;
    align-items: center;
    height: 50px;
    img {
      margin-right: 10px;
    }
    .value {
      line-height: 50px;
      display: flex;
      align-items: end;
    }
  }
  input {
    position: relative;
    z-index: 1;
    max-width: calc(100% - 30px);
    font-size: 32px;
    border: none;
  }
  .position-absolute {
    position: absolute;
  }
  .option {
    margin-top: 40px;
    margin-left: -20px;
    position: absolute;
    z-index: 10000;

    border: 2px solid #b8b8b8;
    border-radius: 12px;
    box-shadow: 0px 0px 5px 3px #0000000d;

    font-size: 32px;
    background-color: var(--T3-color);

    li {
      padding-left: 15px;
      padding-right: 15px;
      padding-top: 10px;
      padding-bottom: 10px;
      display: flex;
      align-items: center;
      img {
        margin-right: 10px;
      }

      &:active {
        background-color: #f6eddc;
      }
      &:first-of-type {
        border-radius: 12px 12px 0 0;
      }
      &:last-of-type {
        border-radius: 0 0 12px 12px;
      }
    }

    .active {
      background-color: #f6eddc;
    }
  }
}
</style>
