<script setup>
import { onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import Theme from "../../components/Theme.vue";
import FourImageOneRow from "../../components/portal/FourImageOneRow.vue";

import closeButton from "../../assets/closeButton.svg";
import noResult from "../../assets/noResult.svg";

import { postListBrands } from "../../api/apiFloorGuide";
import { getLabelInput } from "../../api/apiApp";

const route = useRoute();
const router = useRouter();

const optionList = ["B1", "1F", "2F", "3F", "4F"];
const themeStyle = {
  optionBoxWidth: "606px",
  optionWidth: "102px",
  optionHeight: "102px",
  optionFontSize: "54px",
  optionMarginBottom: "50px",
  optionPadding: "6.8px",
};
const brandList = ref([]);

const defaultSearch = ref(route.query.search);

async function apiPostListBrands(params) {
  try {
    const response = await postListBrands(params)
    brandList.value = response.data
  } catch (err) {
    console.log(err)
  }
}

async function apiGetLabelInput(location, labels) {
  try {
    const response = await getLabelInput({
      location: location,
      labels: labels
    })
    console.log(response.data)
  } catch (error) {
    console.error(error)
  }
}

function getTitle(floor) {
  // 點擊元件 option 觸發
  goTo("/FloorGuide", {
    floor: floor,
  });
}
function getFilter(value) {
  // 輸入框點擊查詢觸發
  if (value) {
    // 阻擋無輸入
    goTo("/FloorGuide/SearchResult", {
      search: value,
    });
  }
}

function goTo(path, query) {
  if (path === "back") {
    router.go(-1);
  } else {
    router.push({
      path: path,
      query: query,
    });
  }
}

function emitClickBrand(e) {
  apiGetLabelInput("樓層導覽", e.brand_name)
  goTo('/FloorGuide/BrandInner', e)
}


watch(route, (newValue) => {
  defaultSearch.value = newValue.query.search;
  apiPostListBrands({
    brands: route.query.search
  })
}, {
  immediate: true
});
</script>
<template>
  <Theme
    :pageTheme="'樓層導覽'"
    :optionList="optionList"
    :defaultOption="''"
    :themeStyle="themeStyle"
    :hasInput="true"
    :defaultInputValue="defaultSearch"
    :iconPositionY="'-350px'"
    @getTitle="getTitle"
    @getFilter="getFilter"
  />
  <div class="header">
    <div class="title">搜尋結果</div>
    <div class="close-result">
      <button type="button" @click="goTo('/FloorGuide')">
        <img :src="closeButton" alt="" />
      </button>
    </div>
  </div>
  <div class="content" v-if="brandList.length">
    <FourImageOneRow :brandList="brandList" @clickBrand="emitClickBrand" />
  </div>
  <div class="content_no-result" v-if="!brandList.length">
    <div>
      <img :src="noResult" />
      <div>Oops!搜尋不到</div>
      <div>"{{ defaultSearch }}"</div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.header {
  width: 100%;
  height: 120px;
  display: flex;
  justify-content: space-between;
  align-items: end;

  .title {
    font-family: Huninn, "Noto Sans TC", sans-serif;
    font-weight: 400;
    font-size: 40px;
    color: var(--T2-color);
    margin-left: 48px;
    margin-bottom: 24px;
  }
  .close-result {
    margin-right: 48px;
    margin-bottom: 24px;

    button {
      background-color: transparent;
      border: none;
    }
  }
}
.content {
    padding-left: 48px;
    padding-right: 48px;
}
.content_no-result {
  width: 100%;
  height: 600px;
  display: flex;
  justify-content: center;
  align-items: end;

  font-family: Huninn, "Noto Sans TC", sans-serif;
  font-weight: 400;
  font-size: 40px;
  color: #9b9b9b;
  text-align: center;
}
</style>
