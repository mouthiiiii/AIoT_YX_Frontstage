<script setup>
import { onMounted, ref } from "vue"
import { useRoute, useRouter } from "vue-router"

import SwiperAutoPlay from "../../components/slider/SwiperAutoPlay.vue";
import AdvertiseQRcode from "../../components/AdvertiseQRCode.vue"

import { postBrandInformation, postBrandPhotos } from "../../api/apiCategoryNavigation";
import { getLabelInput } from "../../api/apiApp";

const route = useRoute()
const router = useRouter()

const title = ref('')
const position = ref('')
const building = ref('')
const type = ref('')
const subCategory = ref('')
const logo = ref('')
const phone = ref('')
const detail = ref('')

const slideList = ref([]) // 輪播圖片放置區

const advertiseData = ref({
    "web": "",
    "booking": ""
})

async function apiPostBrandPhotos(params) {
    try {
        const response = await postBrandPhotos(params)
        response.data.forEach((e, index) => {
            slideList.value[index] = {
                name: e.info_name,
                image: e.image,
            };
        })
    } catch(error) {
        console.error(error)
    }
}

async function apiPostBrandInformation(params) {
    try {
        const response = await postBrandInformation(params)
        console.log(response.data)
        localStorage.setItem('activeFloorBrand', JSON.stringify(response.data));
        title.value = response.data.brand_name
        position.value = response.data.floor
        building.value = response.data.building
        type.value = response.data.category
        subCategory.value = response.data.sub_category
        phone.value = response.data.tel
        logo.value = response.data.logo
        advertiseData.value.web = response.data.web
        advertiseData.value.booking = response.data.book
        detail.value = response.data.detail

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

function goTo(path, query) {
  router.push({
    path: path,
    query: query,
  });
}

function emitClickBanner(e) {
  if (e.name) {
    apiGetLabelInput('樓層導覽', e.name)
    goTo("/News/NewsInner", {
      info_name: e.name,
    });
  }
}

onMounted(() => {
    apiPostBrandPhotos({
        brand: route.query.brand_name
    })
    apiPostBrandInformation({
        brand: route.query.brand_name
    })
})
</script>
<template>
    <SwiperAutoPlay
    class="mySwiper"
    :slideList="slideList"
    :from="'brandInner'"
    :sliderStyle="{
      width: 'calc(100% - 90px)',
      height: '600px',
      borderRadius: '12px'
    }"
    @clickBanner="emitClickBanner"
  />
  <AdvertiseQRcode :advertiseData="advertiseData" />
  <div class="brand-wrapper">
    <div class="header">
        <div class="brand_intro">
            <div class="brand_title">{{ title }}</div>
            <div class="brand_field">
                <div class="subject">樓層棟別</div>
                <div>{{ position }}<span v-if="building"> / {{ building }}</span></div>
            </div>

            <div class="brand_field">
                <div class="subject">品牌類別</div>
                <div>{{ type }}<span v-if="subCategory"> / {{ subCategory }}</span></div>
            </div>

            <div class="brand_field">
                <div class="subject">商家電話</div>
                <div>{{ phone }}</div>
            </div>
        </div>
        <div class="brand_logo">
            <img :src="logo.url" alt="">
        </div>
    </div>
    <div class="content" :class="{
            has_ad : advertiseData.web 
        }">
        <pre v-html="detail"></pre>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.mySwiper {
    padding-top: 50px;
    display: flex;
    align-items: center;
}
.brand-wrapper {
    width: calc(100% - 90px);
    margin-top: 45px;
    padding-top: 45px;
    margin-left: auto;
    margin-right: auto;
    border-top: 2px solid #CDCDCD;
    .header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 30px;
        .brand_intro {
            
            .brand_title {
                font-family: Huninn, "Noto Sans TC", sans-serif;
                font-weight: 700;
                font-size: 48px;
                color: #303030;
                margin-bottom: 32px;
            }
            .brand_field {
                display: flex;
                margin-bottom: 32px;
        
                font-family: Huninn, "Noto Sans TC", sans-serif;
                font-weight: 500;
                font-size: 32px;
                color: #303030;
                .subject {
                    color: var(--T4-color);
                    font-weight: 700;
                    margin-right: 16px;
                }
            }
        }

        .brand_logo {
            img {
                width: 400px;
                border-radius: 12px;
            }
        }
    }
    .content {
        // margin-bottom: 320px;
        pre {
            font-family: Huninn, "Noto Sans TC", sans-serif;
            font-weight: 500;
            font-size: 32px;
            color: #707070;
            margin-bottom: 64px;
            white-space: pre-wrap;
            word-wrap: break-word;
        }
    }
    .has_ad {
        margin-bottom: 320px;
    }
}
</style>