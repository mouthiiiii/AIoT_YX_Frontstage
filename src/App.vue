<script setup>
import { ref, onMounted } from 'vue';
import { useCameraStore } from './stores/cameraStore';
import { useTimerStore } from './stores/timerStore';
import { useMachineLocationStore } from './stores/machineLocationStore';
import { useRouter } from 'vue-router';
import { isDemo } from './demo/mockApi.js';

import Header from './components/Header.vue'

import { postUpload, getMachineLocation } from './api/apiApp';

const router = useRouter()
const cameraStore = useCameraStore();
const timerStore = useTimerStore();
const machineLocationStore = useMachineLocationStore();

const videoDom = ref({})

async function apiGetMachineLocation() {
  try {
    const response = await getMachineLocation();
    machineLocationStore.setLocationData(response.data)
    console.log(machineLocationStore.location)
  } catch (error) {
    console.error(error)
  }
}

async function apiPostUpload(formData) {
  try {
    await postUpload(formData)
  } catch (err) {
    console.log(err)
  }
}

function base64UrlEncode(str) {
  return str.replace('data:image/png;base64,', '')
}

function getImage(image) {
  // 截圖功能
  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("2d")
  canvas.width = image.videoHeight;
  canvas.height = image.videoWidth;
  console.log(canvas.width, canvas.height)

  ctx.clearRect(0,0, canvas.width, canvas.height);
  
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(90 * Math.PI / 180);
  ctx.drawImage(image, -image.videoWidth / 2, -image.videoHeight / 2);

  const base64Img = canvas.toDataURL("image/png")
  image.value = base64UrlEncode(base64Img)

  const Data = new FormData();
  Data.append("filedata", String(image.value))

  apiPostUpload(Data)
}

onMounted(() => {
  apiGetMachineLocation();
  
  timerStore.startListening(180000, router) // 閒置 3min 進待機畫面
  // 展示版不上傳影像，相機等到使用推薦或拍貼功能時才啟用
  if (!isDemo) {
    cameraStore.cameraOn(videoDom.value)
    setInterval(() => {
      getImage(videoDom.value)
    }, 2000)
  }
  let checkLocation = setInterval(() => {
    apiGetMachineLocation();
    if(machineLocationStore.location) {
      clearInterval(checkLocation)
    }
  }, 30000)
})
</script>

<template>
  <Header />
  <router-view />
  <video class="video-dom" ref="videoDom" autoplay v-show="false"></video>
</template>
