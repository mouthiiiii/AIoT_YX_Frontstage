<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

import Theme from "../../components/Theme.vue";
import Select from "../../components/Select.vue";
import Dialog from "../../components/dialog/Dialog.vue";
import FourImageOneRow from "../../components/portal/FourImageOneRow.vue";
import Keyboard from "../../components/keyboard/Keyboard.vue";

import navMap from "../../assets/navMap.svg";
import all from "../../assets/floor-guide/all.svg";
import lady from "../../assets/floor-guide/lady.svg";
import gentleman from "../../assets/floor-guide/gentleman.svg";
import tableware from "../../assets/floor-guide/tableware.svg";
import clothe from "../../assets/floor-guide/clothe.svg";
import bike from "../../assets/floor-guide/bike.svg";
import stroller from "../../assets/floor-guide/stroller.svg";
import castle from "../../assets/floor-guide/castle.svg";
import cabinet from "../../assets/floor-guide/cabinet.svg";
import cup from "../../assets/floor-guide/cup.svg";
import design from "../../assets/floor-guide/design.svg";
import mapIcon from "../../assets/mapIcon.svg";
import thereIsNoMap from "../../assets/thereIsNoMap.svg";
import searchIcon from "../../assets/searchIcon.svg";
import noResult from "../../assets/noResult.svg";
import allFloor from "../../assets/allFloor.svg";
import allFloorIcon from "../../assets/allFloorIcon.svg";
import SVGMapRestroom from "../../assets/floor-guide/SVGMapRestroom.vue";
import SVGMapLactationRoom from "../../assets/floor-guide/SVGMapLactationRoom.vue";
import SVGMapAtm from "../../assets/floor-guide/SVGMapAtm.vue";
import SVGMapElevator from "../../assets/floor-guide/SVGMapElevator.vue";
import SVGMapEscalator from "../../assets/floor-guide/SVGMapEscalator.vue";

import { postListBrands } from "../../api/apiFloorGuide";
import { postFloorMap } from "../../api/apiFloorGuide";
import { getLabelInput, postGetRoute } from "../../api/apiApp";
import { postBrandInformation } from "../../api/apiFloorGuide";

import { useSortStore } from "../../stores/sortStore";
import { useMachineLocationStore } from "../../stores/machineLocationStore";

const router = useRouter();
const sortStore = useSortStore();
const machineLocationStore = useMachineLocationStore();

const optionList = ["所有樓層", "B1", "1F", "2F", "3F", "4F"];
const defaultOption = ref("");
defaultOption.value = machineLocationStore.location; // 初始樓層 ( 機台擺放樓層 )

const defaultMap = ref(""); // 預設樓層地圖

const isMapChange = ref(false) // 地圖過場動畫

const goRouteStatus = ref(true); // 地圖指引的狀態 true: 起始樓層地圖；false: 終點樓層地圖

const filterTerm = ref("");
const filterCategory = ref("");
const filterFloor = ref("");
const filterSearch = ref("");
const isSearching = ref(false); // 是否正在搜尋

const scrollY = ref(0); // 品牌滾動位置
const scrollContainer = ref(null); // 品牌列表 DOM

const activeNavIconIndex = ref(null);

const brandSearch = ref("");

const classifyList = [
  {
    img: all,
    name: "所有品牌",
  },
  {
    img: lady,
    name: "女性商品",
  },
  {
    img: gentleman,
    name: "男性商品",
  },
  {
    img: tableware,
    name: "美食餐飲",
  },
  {
    img: clothe,
    name: "服飾配件",
  },
  {
    img: bike,
    name: "運動/戶外",
  },
  {
    img: stroller,
    name: "童裝/玩具",
  },
  {
    img: castle,
    name: "休閒育樂",
  },
  {
    img: cabinet,
    name: "居家生活",
  },
  {
    img: cup,
    name: "生活便利",
  },
  {
    img: design,
    name: "設計傢俱",
  },
];

const themeToolList = [
  {
    target: "廁所",
    image: SVGMapRestroom,
  },
  {
    target: "哺乳室",
    image: SVGMapLactationRoom,
  },
  {
    target: "ATM",
    image: SVGMapAtm,
  },
  {
    target: "電梯",
    image: SVGMapElevator,
  },
  {
    target: "手扶梯",
    image: SVGMapEscalator,
  },
];

const brandList = ref([]);

const title = ref(defaultOption.value);
const floorMap = ref([]);
const btnActive = ref("");

const activeCategory = ref("");
const activePosition = ref();
const activeBrand = ref(null);
const activeMapFloor = ref(defaultOption.value);
const activeBrandFloor = ref("");

const innerActiveBrand = ref(null);

async function apiPostListBrands(params) {
  isSearching.value = true
  try {
    const response = await postListBrands(params);
    sortStore.setProperty("brand_name");
    brandList.value = sortStore.sort(response.data);
    console.log(brandList.value);
    isSearching.value = false
    setTimeout(() => {
      if (scrollContainer.value) {
        scrollContainer.value.scrollTop = scrollY.value;
      }
    }, 100);
  } catch (err) {
    console.log(err);
    isSearching.value = false
  }
}

async function apiPostFloorMap(params) {
  
  try {
    const response = await postFloorMap(params);
    defaultMap.value = response.data;
    setTimeout(() => {
      
      isMapChange.value = false
    }, 200);
    console.log(defaultMap.value);
    // floorMap.value[0] = response.data;
  } catch (err) {
    console.log(err);
  }
}

async function apiGetLabelInput(location, labels) {
  try {
    const response = await getLabelInput({
      location: location,
      labels: labels,
    });
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}

async function apiPostGetRoute(destination) {
  try {
    const response = await postGetRoute({
      destination: destination,
    });
    if (response.data.length) {
      floorMap.value = response.data;
      if (floorMap.value[1]) {
        activeBrandFloor.value = floorMap.value[1].floor;
      }
    } else {
      floorMap.value = ["noMap"];
    }
  } catch (error) {
    console.error(error);
  }
}

async function apiPostBrandInformation(params) {
  try {
    const response = await postBrandInformation(params);
    console.log(response.data);
    activeBrandFloor.value = response.data.floor;
  } catch (err) {
    console.log(err);
  }
}

function emitsGetSearchValue(e) {
  console.log(e);
  filterSearch.value = e;
  if (filterSearch.value) {
    apiPostListBrands({
      floor: filterFloor.value,
      category: filterCategory.value,
      brands: filterSearch.value,
    });
  } else {
    apiPostListBrands({
      floor: filterFloor.value,
      category: filterCategory.value,
    });
  }
}

function goTo(path, query) {
  router.push({
    path: path,
    query: query,
  });
}

function closeModal() {
  btnActive.value = false;
}

function clickShowMap(floor) {
  activeMapFloor.value = floor;
  if (!activeBrand.value) return;
  goRouteStatus.value = defaultOption.value === floor;
}

function clickThemeIcon(index) {
  activeBrand.value = null;
  goRouteStatus.value = true;
  floorMap.value = ["loading"];
  if (activeNavIconIndex.value === index) {
    activeNavIconIndex.value = null;
    floorMap.value = [];
  } else {
    activeNavIconIndex.value = index;
    activeBrand.value = {
      brand_name: themeToolList[index].target,
    };
    activeMapFloor.value = defaultOption.value;
    activeBrandFloor.value = defaultOption.value;
    apiPostGetRoute(activeBrand.value.brand_name);
  }
}

function clickChangeFilter(e) {
  filterTerm.value = e;
}

function clickGetFilterCategory(filter) {
  console.log(filter);
  brandSearch.value = "";
  filterSearch.value = "";
  filterCategory.value = filter;
  apiPostListBrands({
    floor: filterFloor.value,
    category: filterCategory.value,
  });
}

function clickGetFilterFloor(filter) {
  if(isMapChange.value) return
  brandSearch.value = "";
  filterSearch.value = "";
  isMapChange.value = true
  if(filter === '所有樓層') {
    filterFloor.value = 'all'
    setTimeout(() => {
      defaultMap.value = allFloor
      isMapChange.value = false
    }, 500);
  } else {
    filterFloor.value = filter;
    // defaultMap.value = "";
    apiPostFloorMap({
      floor: filterFloor.value,
      guiding: true,
    });
  }
  apiPostListBrands({
    floor: filterFloor.value,
    category: filterCategory.value,
  });
}

function clickSearchBrand() {
  filterSearch.value = brandSearch.value;
  if (filterSearch.value) {
    apiPostListBrands({
      floor: filterFloor.value,
      category: filterCategory.value,
      brands: filterSearch.value,
    });
  } else {
    apiPostListBrands({
      floor: filterFloor.value,
      category: filterCategory.value,
    });
  }
}

function clickBrandIntro() {
  localStorage.setItem("guideMap", JSON.stringify(floorMap.value));
  goTo("/FloorGuide/BrandInner", activeBrand.value);
}

function clickBrand(brand) {
  goRouteStatus.value = true;
  if (brand?.brand_name === activeBrand.value?.brand_name) {
    floorMap.value = [];
    activeBrand.value = null;
    activeBrandFloor.value = null;
    activeMapFloor.value = defaultOption.value;
  } else {
    floorMap.value = ["loading"];
    activeNavIconIndex.value = null;
    activeBrand.value = brand;
    activeMapFloor.value = defaultOption.value;
    apiPostBrandInformation({
      brand: activeBrand.value.brand_name,
    });
    apiPostGetRoute(activeBrand.value.brand_name);
    localStorage.setItem("floorScrollY", scrollY.value);

    localStorage.setItem(
      "filter",
      JSON.stringify({
        floor: filterFloor.value,
        category: filterCategory.value,
        search: filterSearch.value,
      })
    );
  }
}

// 更新滾動位置的函數
const updateScrollPosition = () => {
  if (scrollContainer.value) {
    scrollY.value = scrollContainer.value.scrollTop;
  }
};

onMounted(() => {
  filterTerm.value = "樓層";
  filterCategory.value = "所有品牌";

  // 添加滾動監聽
  if (scrollContainer.value) {
    scrollContainer.value.addEventListener("scroll", updateScrollPosition);
  }

  if (localStorage.getItem("activeFloorBrand")) {
    innerActiveBrand.value = JSON.parse(
      localStorage.getItem("activeFloorBrand")
    );
    filterFloor.value = JSON.parse(localStorage.getItem("filter")).floor;
    filterCategory.value = JSON.parse(localStorage.getItem("filter")).category;
    brandSearch.value = JSON.parse(localStorage.getItem("filter")).search;
    activeBrandFloor.value = innerActiveBrand.value.floor;
    scrollY.value = localStorage.getItem("floorScrollY");
    floorMap.value[0] = "loading";
    if (brandSearch.value) {
      apiPostListBrands({
        floor: filterFloor.value,
        category: filterCategory.value,
        brands: brandSearch.value,
      });
    } else {
      apiPostListBrands({
        floor: filterFloor.value,
        category: filterCategory.value,
      });
    }
    floorMap.value = JSON.parse(localStorage.getItem("guideMap"));
    activeBrand.value = {
      brand_name: innerActiveBrand.value.brand_name,
      logo: {
        url: innerActiveBrand.value.logo.url,
      },
    };
  } else {
    apiPostListBrands({
      floor: defaultOption.value,
    });
    apiPostFloorMap({
      floor: defaultOption.value,
      guiding: true,
    });

    filterFloor.value = defaultOption.value;
    if (title.value === "3F") {
      activePosition.value = true;
    } else {
      activePosition.value = false;
    }
  }
});

// 當組件卸載時移除滾動監聽
onUnmounted(() => {
  if (scrollContainer.value) {
    scrollContainer.value.removeEventListener("scroll", updateScrollPosition);
  }
});
</script>
<template>
  <div class="theme">
    <div class="theme-header">
      <div class="title-main">樓層導覽</div>
      <div class="title-minor">FLOOR GUIDE</div>
    </div>
    <div class="theme-tips">
      <img :class="activeBrand ? 'animation-jump' : ''" :src="mapIcon" alt="" />
      <div class="tips-main">正在前往:</div>
      <div
        class="tips-minor"
        :style="{ color: activeBrand ? '#303030' : '#B7B7B7' }"
      >
        {{ activeBrand?.brand_name || "點擊下方品牌或設施即可進行導覽" }}
      </div>
    </div>
    <div class="theme-image">
      <div class="map-loading" v-if="floorMap[0] === 'loading'">
        <div class="loading-wrapper">
          <div class="la-ball-atom la-3x">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
          <div>地圖生成中</div>
        </div>
      </div>
      <img
        class="no-map"
        :src="thereIsNoMap"
        alt=""
        v-if="floorMap[0] === 'noMap'"
      />
      <img
        :style="{ width: filterFloor === 'B1' ? '85%':'100%',
        transition: isMapChange ? 'transform 0.7s ,opacity 0.5s':'0s',
          transform: isMapChange ? 'scale(0.7)':'scale(1)',
          opacity: isMapChange ? '0':'1'
         }"
        :src="defaultMap + '?m=' + Math.random()"
        alt=""
        v-if="!floorMap[0] && defaultMap !== allFloor"
      />
      <img 
        :style="{ width: '90%',
          transition: isMapChange ? 'transform 0.7s ,opacity 0.5s':'0s',
          transform: isMapChange ? 'scale(0.7)':'scale(1)',
          opacity: isMapChange ? '0':'1'
         }"
        :src="allFloor"
        alt=""
        v-if="!floorMap[0] && defaultMap === allFloor"
      />
      <img
        :style="{ width: activeMapFloor === 'B1' ? '85%' : '100%' }"
        :src="floorMap[0].url + '?m=' + Math.random()"
        alt=""
        v-if="goRouteStatus && floorMap[0]?.url"
      />
      <img
        :style="{ width: activeMapFloor === 'B1' ? '85%' : '100%' }"
        :src="floorMap[1].url + '?m=' + Math.random()"
        alt=""
        v-if="!goRouteStatus && floorMap[1]"
      />
    </div>
    <div class="theme-toolbar">
      <ul>
        <li v-for="(icon, index) in themeToolList">
          <button
            type="button"
            @click="clickThemeIcon(index)"
            :style="{ opacity: floorMap[0] === 'loading' ? 0.4 : 1 }"
            :disabled="floorMap[0] === 'loading'"
          >
            <component
              :is="icon.image"
              :color="
                activeNavIconIndex === index ? '#FFFFFF' : 'var(--T4-color)'
              "
              :bgColor="
                activeNavIconIndex === index ? 'var(--T4-color)' : 'white'
              "
            ></component>
          </button>
        </li>
      </ul>
      <div class="nav-floor">
        <div class="floor_btn-wrapper" :style="{ paddingBottom: !floorMap[0] ? '10px': '0'}">
          <button
            :class="activeMapFloor === defaultOption ? 'btn-active' : ''"
            type="button"
            @click="clickShowMap(defaultOption)"
          >
            <div v-if="floorMap[0]">
              {{ defaultOption }}
            </div>
            <div v-if="!floorMap[0] && filterFloor !== 'all'">
              {{ filterFloor }}
            </div>
            <img :src="allFloorIcon" alt="" v-if="!floorMap[0] && filterFloor === 'all'">
          </button>
          <div v-show="floorMap[0]">目前樓層</div>
        </div>
        <div
          class="triangle"
          v-if="
            activeBrandFloor &&
            activeBrandFloor !== defaultOption &&
            floorMap[0] !== 'loading'
          "
        ></div>
        <div
          class="floor_btn-wrapper"
          :style="{ paddingBottom: '0'}"
          v-show="
            activeBrandFloor &&
            activeBrandFloor !== defaultOption &&
            floorMap[0] !== 'loading'
          "
        >
          <button
            :class="activeMapFloor === activeBrandFloor ? 'btn-active' : ''"
            type="button"
            @click="clickShowMap(activeBrandFloor)"
          >
            {{ activeBrandFloor }}
          </button>
          前往樓層
        </div>
      </div>
    </div>
  </div>

  <!-- <Dialog
    :dialogImage="floorMap"
    :position="activePosition"
    :dialogStyle="{
      dialogWidth: '100%',
      imgWidth: '100%',
    }"
    @closeModal="closeModal"
    v-if="btnActive"
  /> -->
  <div class="guide-list">
    <div class="loading-mask" v-if="floorMap[0] === 'loading'"></div>
    <div class="list-filter">
      <div class="filter-header">
        <button
          :style="{
            color: filterTerm === '樓層' ? 'var(--T1-color)' : '#575757',
          }"
          type="button"
          @click="clickChangeFilter('樓層')"
        >
          樓層
        </button>
        <button
          :style="{
            color: filterTerm === '分類' ? 'var(--T1-color)' : '#575757',
          }"
          type="button"
          @click="clickChangeFilter('分類')"
        >
          分類
        </button>
      </div>
      <ul class="filter-content">
        <li v-for="filter in optionList" v-if="filterTerm === '樓層'">
          <button
            :style="{
              backgroundColor:
                filterFloor === filter || (filterFloor === 'all' && filter === '所有樓層') ? '#FFF4DF' : 'var(--T3-color)',
            }"
            type="button"
            @click="clickGetFilterFloor(filter)"
          >
            {{ filter }}
          </button>
        </li>
        <li v-for="filter in classifyList" v-if="filterTerm === '分類'">
          <button
            :style="{
              backgroundColor:
                filterCategory === filter.name ? '#FFF4DF' : 'var(--T3-color)',
            }"
            type="button"
            @click="clickGetFilterCategory(filter.name)"
          >
            {{ filter.name }}
          </button>
        </li>
      </ul>
    </div>
    <div class="list-data">
      <div class="data-header">
        <Keyboard :sideTool="true" :placeholder="'搜尋品牌'" :noLan="[]" @enter="emitsGetSearchValue" />
        <!-- <button type="button" @click="clickSearchBrand">
          <img :src="searchIcon" alt="" />
        </button> -->
        <button
          :style="{ opacity: activeBrand?.logo ? 1 : 0.4 }"
          type="button"
          @click="clickBrandIntro"
          :disabled="!activeBrand?.logo"
        >
          品牌介紹
        </button>
      </div>
      <div class="active-filter" v-if="!filterSearch">
        樓層 : {{ filterFloor === 'all' ? '所有樓層':filterFloor }}｜ 分類 : {{ filterCategory }}
      </div>
      <div class="active-filter" v-if="filterSearch">
        搜尋 : {{ filterSearch }}
      </div>
      <div class="data-content" ref="scrollContainer">
        <ul>
          <li v-for="brand in brandList">
            <button type="button" @click="clickBrand(brand)">
              <img
                :class="
                  activeBrand?.brand_name === brand.brand_name
                    ? 'btn-active'
                    : ''
                "
                :src="brand.logo.url"
                alt=""
              />
            </button>
          </li>
        </ul>
        <div class="loading" v-if="isSearching">
          <div class="animation-loading"></div>
        </div>
        <div class="no-result" v-if="!brandList.length && filterSearch">
          <img :src="noResult" alt="" />
          <div>Oops!搜尋不到</div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.theme {
  width: 100%;
  height: 756px;
  background-color: var(--T3-color);
  .theme-header {
    padding-top: 50px;
    font-family: Huninn, "Noto Sans TC", sans-serif;
    color: #f6ab00;
    text-align: center;
    .title-main {
      font-size: 64px;
      line-height: 47px;
      font-weight: 500;
    }
    .title-minor {
      font-size: 36px;
      font-weight: 400;
    }
  }
  .theme-tips {
    display: flex;
    align-items: center;
    margin-left: 84px;
    margin-top: 32px;
    margin-bottom: 16px;
    .animation-jump {
      animation-name: keepjump;
      animation-duration: 1.5s;
      animation-iteration-count: infinite;
      animation-timing-function: ease;
    }
    img {
      margin-bottom: 10px;
    }
    .tips-main {
      font-family: Huninn, "Noto Sans TC", sans-serif;
      font-weight: 500;
      font-size: 32px;
      color: #303030;
      margin-right: 10px;
    }
    .tips-minor {
      font-family: Huninn, "Noto Sans TC", sans-serif;
      font-weight: 500;
      font-size: 32px;
    }

    @keyframes keepjump {
      0% {
        transform: translateY(0px);
      }
      30% {
        transform: translateY(-20px);
      }
      50% {
        transform: translateY(0);
      }
    }
  }
  .theme-image {
    width: 100%;
    height: 382px;
    text-align: center;
    overflow: hidden;
    img {
      transition: transform 0.5s;
    }

    .no-map {
      width: 264px;
      margin-top: 100px;
    }

    .map-loading {
      font-size: 28px;
      color: #575757;
      height: 100%;
      display: flex;
      align-items: center;
      .loading-wrapper {
        width: 100%;
        .la-ball-atom {
          margin-left: auto;
          margin-right: auto;
          margin-bottom: 24px;
        }
      }
    }
  }
  .theme-toolbar {
    height: 110px;
    padding-left: 48px;
    padding-right: 48px;
    display: flex;
    justify-content: space-between;
    align-items: end;
    ul {
      display: flex;
      li {
        margin-right: 20px;
        button {
          border: none;
          background-color: transparent;
          padding: 0;
        }
      }
    }
    .nav-floor {
      display: flex;
      align-items: center;
      .floor_btn-wrapper {
        text-align: center;
        font-size: 20px;
        padding-bottom: 10px;
        button {
          display: block;
          width: 80px;
          height: 80px;
          border-radius: 15px;
          border: 2px solid #bbbbbb;
          background-color: var(--T3-color);
          padding: 0px;
          font-family: Huninn, "Noto Sans TC", sans-serif;
          font-weight: 500;
          font-size: 40px;
          color: var(--T2-color);
          &.btn-active {
            color: var(--T3-color);
            background-color: var(--T1-color);
            box-shadow: 10px 10px 30px 0px #e5930466;
            border: none;
          }
        }
      }
      .triangle {
        width: 25px;
        height: calc(100px / 3);
        clip-path: polygon(0 0, 100% 50%, 0 100%);
        background-color: var(--T4-color);
        margin-right: 20px;
        margin-left: 20px;
      }
    }
  }
}

.guide-list {
  position: relative;
  z-index: 10;
  min-height: calc(100vh - 940px);
  display: flex;
  border-top: 2px solid #b8b8b8;
  overflow: hidden;

  .loading-mask {
    position: fixed;
    width: 100%;
    min-height: calc(100vh - 940px);
    background-color: #00000066;
  }
  .list-filter {
    width: 220px;
    background-color: var(--T3-color);
    .filter-header {
      width: 100%;
      height: 72px;
      margin-top: 25px;
      display: flex;
      align-items: center;
      button {
        font-family: "Noto Sans TC", sans-serif;
        font-size: 32px;
        line-height: 46px;
        border: none;
        background-color: transparent;
        font-weight: 400;
        padding: 0;
        width: 50%;
        &:first-of-type {
          border-right: 1px solid #575757;
        }
      }
    }
    .filter-content {
      li {
        width: 100%;
        height: 72px;
        background-color: var(--T3-color);
        display: flex;
        justify-content: center;
        align-items: center;

        button {
          border: none;
          background-color: transparent;
          font-family: "Noto Sans TC", sans-serif;
          font-weight: 400;
          font-size: 32px;
          color: #575757;
          width: 100%;
          height: 100%;
        }
      }
    }
  }
  .list-data {
    width: calc(100% - 316px);
    padding: 48px;
    .data-header {
      display: flex;
      justify-content: space-between;
      .input-wrapper {
        width: 300px;
        height: 72px;
        border-radius: 12px;
        border: 2px solid #bbbbbb;
        background-color: #ffffff;
        display: flex;
        justify-content: space-around;
        align-items: center;
        input {
          border: none;
          outline: none;
          width: calc(100% - 72px);
          padding-left: 20px;
          font-family: Huninn, "Noto Sans TC", sans-serif;
          font-weight: 500;
          font-size: 36px;
        }
        button {
          width: fit-content;
          background-color: transparent;
        }
      }
      button {
        width: 176px;
        height: 74px;
        border: none;
        font-family: Huninn, "Noto Sans TC", sans-serif;
        font-weight: 700;
        border-radius: 12px;
        font-size: 32px;
        color: var(--T3-color);
        background-color: var(--T4-color);
      }
    }
    .active-filter {
      font-size: 32px;
      color: #575757;
      margin-top: 32px;
      margin-bottom: 32px;
    }
    .data-content {
      margin-right: -30px;
      height: 638px;
      padding-bottom: 40px;
      overflow-y: auto;
      ul {
        margin-top: -32px;
        padding-left: 8px;
        li {
          display: inline-block;
          width: 228px;
          height: 170px;
          margin-right: 40px;
          margin-top: 40px;
          &:nth-of-type(3n) {
            margin-right: 0;
          }
          button {
            border: none;
            padding: 0;
            width: 100%;
            box-shadow: 0px 0px 8.37px 0px #a2a2a24d;
            border-radius: 8px;

            img {
              border-radius: 8px;
              width: 100%;
              &.btn-active {
                outline: 8px solid var(--T1-color);
              }
            }
          }
        }
      }
      .no-result {
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: 40px;
        color: #9b9b9b;
      }
    }
  }
}
.loading {

  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  .animation-loading {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 7px solid #9B9B9B;
    border-right: 7px solid transparent;
    animation: rotate 1s infinite linear;
  
    @keyframes rotate {
      0% {
        rotate: 0;
      } 100% {
        rotate: 360deg;
      }
    }
}
}
</style>
