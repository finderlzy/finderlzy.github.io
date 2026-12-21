// 点击正文里的图片放大查看：点遮罩、点图片或按 Esc 关闭。
// 用事件委托挂在 document 上，SPA 换页后新插入的图片也能用，不用每次 nav 重新绑定。

const overlay = document.createElement("div")
overlay.className = "lightbox"
overlay.setAttribute("role", "dialog")
overlay.setAttribute("aria-modal", "true")
const big = document.createElement("img")
overlay.appendChild(big)

function open(src: string, alt: string) {
  big.src = src
  big.alt = alt
  document.body.appendChild(overlay)
  document.documentElement.classList.add("lightbox-open")
  // 下一帧再加 class，让淡入动画生效
  requestAnimationFrame(() => overlay.classList.add("show"))
}

function close() {
  if (!overlay.isConnected) return
  overlay.classList.remove("show")
  document.documentElement.classList.remove("lightbox-open")
  setTimeout(() => {
    if (!overlay.classList.contains("show")) overlay.remove()
  }, 200)
}

document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement | null
  if (!target) return
  if (overlay.contains(target)) {
    close()
    return
  }
  if (!(target instanceof HTMLImageElement)) return
  // 只管正文里的图；带链接的图、悬浮预览里的图保持原样
  if (!target.closest("article") || target.closest("a, .popover")) return
  e.preventDefault()
  open(target.currentSrc || target.src, target.alt)
})

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") close()
})

document.addEventListener("nav", close)
