export function initScrollProgress() {
  const progress = document.querySelector('.scroll-progress')
  const ring = progress?.querySelector('.scroll-progress-value')
  const label = progress?.querySelector('.scroll-progress-label')
  if (!progress || !ring || !label) return

  const circumference = ring.getTotalLength()
  ring.style.strokeDasharray = `${circumference} ${circumference}`
  ring.style.strokeDashoffset = String(circumference)

  let frameRequested = false
  const updateProgress = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
    const ratio = scrollableHeight > 0 ? Math.min(Math.max(window.scrollY / scrollableHeight, 0), 1) : 0
    const percent = Math.round(ratio * 100)

    ring.style.strokeDashoffset = String(circumference * (1 - ratio))
    label.textContent = `${percent}%`
    progress.setAttribute('aria-valuenow', String(percent))
    progress.setAttribute('aria-valuetext', `${percent}%`)
    frameRequested = false
  }
  const scheduleUpdate = () => {
    if (frameRequested) return
    frameRequested = true
    window.requestAnimationFrame(updateProgress)
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
  window.addEventListener('load', scheduleUpdate, { once: true })
  updateProgress()
}
