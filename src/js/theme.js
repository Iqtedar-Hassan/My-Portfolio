const STORAGE_KEY = 'iqtedar-portfolio-theme'

function getInitialTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEY)
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function updateThemeControl(theme) {
  const toggle = document.querySelector('.theme-toggle')
  if (!toggle) return
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  toggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`)
  toggle.setAttribute('aria-pressed', String(theme === 'dark'))
  toggle.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀' : '◐'
}

export function initTheme() {
  const theme = getInitialTheme()
  document.documentElement.dataset.theme = theme
  updateThemeControl(theme)

  document.querySelector('.theme-toggle')?.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    localStorage.setItem(STORAGE_KEY, nextTheme)
    updateThemeControl(nextTheme)
  })
}
