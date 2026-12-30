<script setup>
import back from "../assets/back.svg";
import home from "../assets/home.svg";
import { useRouter } from "vue-router";
const router = useRouter();
const goTo = (where) => {
  switch (where) {
    case "back":
      router.go(-1);
      break;
    case "home":
      router.push("/");
      break;
  }
};
</script>
<template>
  <div class="navigation_btn">
    <button class="leftside_btn" @click="goTo('back')">
      <img :src="back" alt="返回" />
      返回
    </button>
    <span class="separate"></span>
    <button class="rightside_btn" @click="goTo('home')">
      <img :src="home" alt="首頁" />
      首頁
    </button>
  </div>
</template>
<style lang="scss" scoped>
.navigation_btn {
  margin-right: auto;
  margin-left: auto;
  position: fixed;bottom: 0;
  left: calc(50% - 225px);
  z-index: 9998;
  width: 450px;
  height: 80px;
  background-color: var(--T4-color);
  display: flex;
  justify-content: center;
  border-radius: 180px 180px 0 0;

  .leftside_btn,
  .rightside_btn {
    width: 50%;
    margin-top: 18px;
    margin-bottom: 18px;
    background-color: transparent;
    border: none;
    font-size: 36px;
    line-height: 24px;
    font-weight: 500;
    color: var(--T3-color);
  }
  .leftside_btn {
    padding-left: 45px;
    border-right: 2px solid var(--T3-color);
  }
  .rightside_btn {
    padding-right: 45px;
  }
}
</style>
