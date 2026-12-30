<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

import DialogQRCode from "../../components/dialog/DialogQRCode.vue";

import SVGRobot from "../../assets/category/SVGRobot.vue";
import SVGLady from "../../assets/category/SVGLady.vue";
import SVGClothe from "../../assets/category/SVGClothe.vue";
import SVGStroller from "../../assets/category/SVGStroller.vue";
import SVGCabinet from "../../assets/category/SVGCabinet.vue";
import SVGDesign from "../../assets/category/SVGDesign.vue";
import SVGTableware from "../../assets/category/SVGTableware.vue";
import SVGGentleman from "../../assets/category/SVGGentleman.vue";
import SVGBike from "../../assets/category/SVGBike.vue";
import SVGCastle from "../../assets/category/SVGCastle.vue";
import SVGCup from "../../assets/category/SVGCup.vue";
import SVGBag from "../../assets/category/SVGBag.vue";
import arrowRight from "../../assets/arrowRight.svg";
import onlineShopLogo from "../../assets/onlineShopLogo.svg";
import { demoUrl } from "../../demo/mockApi.js";

import { postListBrandsCategory } from "../../api/apiCategoryNavigation";
import { getLabelInput } from "../../api/apiApp";

import { useSortStore } from "../../stores/sortStore";
import { useRecommendationStore } from "../../stores/recommendationStore";


const route = useRoute();
const router = useRouter();
const sortStore = useSortStore();
const recommendationStore = useRecommendationStore();

const categoryList = [
  {
    image: SVGRobot,
    name: "好物推薦",
  },
  {
    image: SVGLady,
    name: "女性商品",
  },
  {
    image: SVGClothe,
    name: "服飾配件",
  },
  {
    image: SVGStroller,
    name: "童裝/玩具",
  },
  {
    image: SVGCabinet,
    name: "居家生活",
  },
  {
    image: SVGDesign,
    name: "設計傢俱",
  },
  {
    image: SVGTableware,
    name: "美食餐飲",
  },
  {
    image: SVGGentleman,
    name: "男性商品",
  },
  {
    image: SVGBike,
    name: "運動/戶外",
  },
  {
    image: SVGCastle,
    name: "休閒育樂",
  },
  {
    image: SVGCup,
    name: "生活便利",
  },
  {
    image: SVGBag,
    name: "線上購",
  },
];


const brandList = ref([]);
const detectedRecommendationList = ref([])

const activeCategory = ref("");
const foodListTheme = ref([])
const foodListSnack = ref([])
const foodListDessert = ref([])
const foodListFastFood = ref([])

const foodList = ref([
  { 
    type:"主題餐廳",
    list: foodListTheme.value
  },
  { 
    type:"甜品/飲品",
    list: foodListSnack.value
  },
  { 
    type:"美味小吃",
    list: foodListDessert.value
  },
  { 
    type:"輕食/速食",
    list: foodListFastFood.value
  },
])

async function apiPostListBrandsCategory (category) {
  sortStore.setProperty("brand_name")
  try {
    const response = await postListBrandsCategory({
    category: category
  })
  const floorB1 = sortStore.sort(filterByFloor(response.data, 'B1'))
  const floor1F = sortStore.sort(filterByFloor(response.data, '1F'))
  const floor2F = sortStore.sort(filterByFloor(response.data, '2F'))
  const floor3F = sortStore.sort(filterByFloor(response.data, '3F'))
  const floor4F = sortStore.sort(filterByFloor(response.data, '4F'))
  brandList.value = [...floorB1, ...floor1F, ...floor2F, ...floor3F, ...floor4F]
  console.log(brandList.value)
  } catch (err) {
    console.log(err)
  }
  filterFoodBrandList(category)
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

function filterByFloor(data, floor) {
  return data.filter((e) => e.floor === floor);
}

function toggleStatus(active) {
  apiGetLabelInput("品牌導覽", active)
  activeCategory.value = active; // icon 變色功能
  if (active === "好物推薦" && !recommendationStore.status) {
    router.push("/IntelligenRecommendation");
  } else {
    apiPostListBrandsCategory(activeCategory.value)
  }
}

function filterFoodBrandList(category) {
  if(category === "美食餐飲") {
    console.log(brandList.value)
    brandList.value.forEach(e => {
    switch (e.sub_category) {
      case "主題餐廳":
        foodListTheme.value.push(e)
        break;
      case "甜品/飲品":
        foodListSnack.value.push(e)
        break;
      case "美味小吃":
      foodListDessert.value.push(e)
        break;
      case "輕食/速食":
      foodListFastFood.value.push(e)
        break;
    }
  })
  console.log(foodList.value)
  }
}

function goTo(path, query) {
  router.push({
    path: path,
    query: query,
  });
}

function clickBrand(brand) {
  apiGetLabelInput("品牌導覽", brand.brand_name)
  goTo('/CategoryNavigation/CategoryNavigationInner', {
    brand_name: brand.brand_name,
    tag: brand.category
  })
}

function clickFoodBrand(brand) {
  apiGetLabelInput("品牌導覽", brand.brand_name)
  goTo('/CategoryNavigation/CategoryNavigationInner', {
    brand_name: brand.brand_name,
    tag: brand.category
  })
}

function clickRecommend(brand) {
  apiGetLabelInput("品牌導覽", brand.brand_name)
  goTo('/CategoryNavigation/CategoryNavigationInner', {
    brand_name: brand.brand_name,
    tag: route.query.tag
  })
}

onMounted(() => {
  activeCategory.value = localStorage.getItem('categoryTag');
  apiPostListBrandsCategory(activeCategory.value)
  detectedRecommendationList.value = recommendationStore.list;
  console.log(route.query)
});
</script>
<template>
  <div class="header">
    <div class="title">
      <div class="title_en">C A T E G O R Y</div>
      <div class="title_zh">品牌導覽</div>
    </div>
    <ul class="nav">
      <li v-for="category in categoryList">
        <component
          class="category-image"
          :class="{ active: activeCategory === category.name }"
          :is="category.image"
          :isActive="activeCategory === category.name"
          @toggleStatus="toggleStatus"
        />
        <div class="category-name">{{ category.name }}</div>
      </li>
    </ul>
  </div>
  <div class="content">
    <DialogQRCode
      :dialogImage="demoUrl()"
      :dialogStyle="{
        dialogBackgroundColor: 'transparent',
      }"
      :dialogInfo="'掃描QR code使用手機瀏覽線上購'"
      :maskOff="true"
      v-if="activeCategory === '線上購'"
    >
      <div class="qrcode-logo">
        <img :src="onlineShopLogo" alt="">
      </div>
    </DialogQRCode>
    <ul
      class="brand-list"
      v-if="activeCategory !== '好物推薦' && activeCategory !== '美食餐飲'"
    >
      <li
        class="brand"
        v-for="brand in brandList"
        @click="clickBrand(brand)"
      >
        <div
          class="brand_floor"
          :style="{
            backgroundColor:
              brand.floor === 'B1'
                ? 'var(--T1-color)'
                : brand.floor === '1F'
                ? 'var(--T1-color)'
                : brand.floor === '2F'
                ? 'var(--T1-color)'
                : brand.floor === '3F'
                ? 'var(--T1-color)'
                : brand.floor === '4F'
                ? 'var(--T1-color)'
                : 'var(--T1-color)',
          }"
        >
          {{ brand.floor }}
        </div>
        <img :src="brand.logo.url" alt="" />
      </li>
    </ul>

    <ul class="brand-list" v-if="activeCategory === '美食餐飲'">
      <li v-for="food in foodList">
        <div class="subtitle">{{ food.type }}</div>
        <ul>
          <li
            class="brand"
            v-for="list in food.list"
            @click="clickFoodBrand(list)"
          >
            <div
              class="brand_floor"
              :style="{
                backgroundColor:
                  list.floor === 'B1'
                    ? 'var(--T1-color)'
                    : list.floor === '1F'
                    ? 'var(--T1-color)'
                    : list.floor === '2F'
                    ? 'var(--T1-color)'
                    : list.floor === '3F'
                    ? 'var(--T1-color)'
                    : list.floor === '4F'
                    ? 'var(--T1-color)'
                    : 'var(--T1-color)',
              }"
              
            >
              {{ list.floor }}
            </div>
            <img :src="list.logo.url" alt="" />
          </li>
        </ul>
      </li>
      
    </ul>

    <ul class="brand-list" v-if="activeCategory === '好物推薦'">
      <li
        class="ai_recommend"
        v-for="(brand, index) in detectedRecommendationList"
        @click="clickRecommend(brand)"
      >
        <div class="brand_logo">
          <img :src="brand.logo.url" alt="" />
        </div>
        <div class="info-wrapper">
          <div class="rank">TOP {{ index + 1 }}</div>
          <ul class="brand_info">
            <li>
              <div class="subject">品牌名稱</div>
              {{ brand.brand_name }}
            </li>
            <li>
              <div class="subject">樓層棟別</div>
              {{ brand.floor }}
            </li>
            <li>
              <div class="subject">品牌類別</div>
              {{ brand.category }}
            </li>
          </ul>
        </div>
        <div class="arrow">
          <img :src="arrowRight" alt="" />
        </div>
      </li>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
.header {
  text-align: center;
  margin-top: 48px;
  .title {
    font-family: "Noto Sans TC", sans-serif;
    font-weight: 700;
    font-size: 40px;

    .title_en {
      color: #575757;
    }
    .title_zh {
      color: #303030;
    }
  }
  .nav {
    width: 990px;
    margin-left: auto;
    margin-right: auto;
    margin-top: 48px;
    li {
      display: inline-block;
      width: 140px;
      margin-left: 10px;
      margin-right: 10px;
      margin-top: 10px;

      &:nth-of-type(-n + 6) {
        // 前 6 個 li 沒有上方間距
        margin-top: 0;
      }
      .category-image {
        margin-left: auto;
        margin-right: auto;
        display: flex;
      }
      .category-name {
        font-family: Huninn, "Noto Sans TC", sans-serif;
        font-weight: 500;
        font-size: 24px;
        color: #666666;

        margin-top: 12px;
      }
      .active {
        animation: zoomIn 0.5s ease;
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

.content {
  margin-top: 48px;
  margin-left: 48px;
  margin-right: 48px;
  border-top: 1px solid #898888;
  box-sizing: border-box;
  height: 1120px;
  overflow-y: scroll;
  .qrcode-logo {
    display: flex;
    justify-content: center;
  }
  .brand-list {
    margin-top: 48px;
    margin-bottom: 80px;
    .subtitle {
      font-family: Huninn, "Noto Sans TC", sans-serif;
      font-size: 40px;
      color: var(--T2-color);
      margin-bottom: 19px;
    }
    .brand {
      display: inline-block;
      width: 228px;
      height: 170px;
      margin-right: 20px;
      margin-bottom: 38px;
      box-sizing: border-box;
      border: 1.05px solid #e3e3e3;
      box-shadow: 0px 0px 8.37px 0px #a2a2a24d;
      border-radius: 8px;

      .brand_floor {
        position: relative;
        z-index: 20;
        margin-top: -19px;
        width: 90px;
        height: 38px;
        border-radius: 8px 0 8px 0;

        font-family: Huninn, "Noto Sans TC", sans-serif;
        font-weight: 500;
        font-size: 24px;
        color: var(--T3-color);
        text-align: center;
      }
      img {
        margin-top: -19px;
        width: 100%;
        border-radius: 8px;
      }
      &:nth-of-type(4n) {
        margin-right: 0;
      }
    }
    .ai_recommend {
      display: flex;
      height: 250px;
      margin-bottom: 50px;
      .brand_logo {
        width: 320px;
        display: flex;
        align-items: center;

        img {
          width: 100%;
          border-radius: 12px;
          border: 1.49px solid #e3e3e3;
          box-shadow: 0px 0px 11.89px 0px #a2a2a24d;
        }
      }
      .info-wrapper {
        font-family: Huninn, "Noto Sans TC", sans-serif;
        font-size: 32px;
        line-height: 50px;
        width: 568px;
        margin-left: 15px;
        .rank {
          font-weight: 700;
          color: var(--T4-color);
          margin-bottom: 15px;
        }
        .brand_info {
          li {
            display: flex;
            font-weight: 500;
            color: #303030;
            margin-bottom: 15px;
            .subject {
              font-weight: 700;
              color: #666666;
              margin-right: 15px;
            }

            &:last-of-type {
              margin-bottom: 0;
            }
          }
        }
      }
      .arrow {
        display: flex;
        align-items: end;
      }
    }
  }
}
</style>
