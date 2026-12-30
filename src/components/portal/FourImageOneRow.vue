<script setup>
const props = defineProps({
    brandList: Array
})

const emit = defineEmits(["clickBrand"])

function clickBrand(brand) {
  emit("clickBrand", brand)
}

</script>
<template>
    <ul class="portal">
      <li v-for="brand in brandList">
        <button type="button" @click="clickBrand(brand)">
          <img :src="brand.logo.url" alt="" />
        </button>
      </li>
    </ul>
</template>
<style lang="scss" scoped>
.portal {
    li {
      display: inline-block;
      width: 225px;
      height: 170px;
      border: 1.05px solid #e3e3e3;
      box-sizing: border-box;
      box-shadow: 0px 0px 8.37px 0px #a2a2a24d;
      margin-right: 24px;
      margin-bottom: 24px;

      &:nth-of-type(4n) {
        margin-right: 0;
      }
      button {
        padding: 0;
        border: none;
        img {
          max-width: 100%;
        }
      }
    }
  }
  </style>