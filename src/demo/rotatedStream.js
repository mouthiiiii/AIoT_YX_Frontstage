// 機台的鏡頭是側著安裝的，所以畫面用 CSS 轉了 90 度。
// 展示版用的是一般電腦或手機的鏡頭，先反向轉好，畫面看起來才會是正的。
export async function rotatedStream(stream) {
  const source = document.createElement('video')
  source.muted = true
  source.playsInline = true
  source.srcObject = stream
  await source.play()

  const canvas = document.createElement('canvas')
  canvas.width = 1440 // 機台鏡頭是 4:3，畫面的位置都照這個比例排
  canvas.height = 1080
  const ctx = canvas.getContext('2d')
  const draw = () => {
    if (stream.getTracks().every((t) => t.readyState === 'ended')) return
    const { videoWidth: w, videoHeight: h } = source
    if (w && h) {
      const scale = Math.max(canvas.height / w, canvas.width / h) // 填滿直式畫面，多的裁掉
      ctx.save()
      ctx.translate(canvas.width / 2, canvas.height / 2)
      ctx.rotate(-Math.PI / 2)
      ctx.drawImage(source, (-w * scale) / 2, (-h * scale) / 2, w * scale, h * scale)
      ctx.restore()
    }
    requestAnimationFrame(draw)
  }
  draw()
  return canvas.captureStream(30)
}
