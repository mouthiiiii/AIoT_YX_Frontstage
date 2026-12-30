<script setup>
import { onUnmounted } from "vue";
import NavigationBtn from "../components/NavigationBtn.vue";

onUnmounted(() => {
  localStorage.removeItem('activeFloorBrand')
  localStorage.removeItem('floorScrollY')
  localStorage.removeItem('guideMap')
  localStorage.removeItem('filter')
})
</script>
<template>
  <router-view></router-view>
  <NavigationBtn />

</template>
<style lang="scss" scoped>
</style>
