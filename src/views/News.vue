<script setup>
import NavigationBtn from "../components/NavigationBtn.vue";
</script>
<template>
  <router-view></router-view>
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

    .btn {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      border: none;
      background-color: var(--T2-color);
      margin-right: 10px;
      display: flex;
      justify-content: center;
      align-items: center;

      img {
        color: white;
      }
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
      .event_position {
        color: #303030;
        font-size: 20px;
      }
    }
  }
}
</style>
