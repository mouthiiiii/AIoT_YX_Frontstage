<script setup>
import { onUnmounted } from "vue";
import NavigationBtn from "../components/NavigationBtn.vue";

import { useRecommendationStore } from "../stores/recommendationStore";

const recommendationStore = useRecommendationStore();

onUnmounted(() => {
  recommendationStore.clearList()
  localStorage.clear('categoryTag')
})
</script>
<template>
  <router-view></router-view>
  <NavigationBtn />
</template>
<style lang="scss" scoped>
</style>
