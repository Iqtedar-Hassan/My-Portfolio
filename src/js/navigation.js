export function initNavigation() {
  const toggle = document.querySelector('.nav-toggle')
  const menu = document.querySelector('.nav-menu')
  const links = [...document.querySelectorAll('.nav-link')]
  const sections = [...document.querySelectorAll('main section[id]')]

  const closeMenu = () => {
    menu?.classList.remove('open')
    toggle?.setAttribute('aria-expanded', 'false')
    document.body.classList.remove('nav-open')
  }

  toggle?.addEventListener('click', () => {
    const isOpen = menu?.classList.toggle('open') ?? false
    toggle.setAttribute('aria-expanded', String(isOpen))
    document.body.classList.toggle('nav-open', isOpen)
  })

  links.forEach((link) => link.addEventListener('click', closeMenu))

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href')
      if (href === '#') {
        event.preventDefault()
      }
    })
  })

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (!visible) return
      links.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`)
      })
    }, { rootMargin: '-30% 0px -55%', threshold: [0.1, 0.25, 0.5] })

    sections.forEach((section) => observer.observe(section))
  }

  document.querySelector('.back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080) closeMenu()
  })
}
