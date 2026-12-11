import './css/style.css'
import './css/responsive.css'
import './css/animations.css'
import { initTheme } from './js/theme.js'
import { initNavigation } from './js/navigation.js'
import { renderProjects } from './js/projects.js'
import { renderSkills } from './js/skills.js'
import { initContactForm } from './js/contact.js'
import { initIcons } from './js/icons.js'
import { initAnimations } from './js/animations.js'
import { initScrollProgress } from './js/scroll-progress.js'

initTheme()
initNavigation()
renderProjects()
renderSkills()
initContactForm()
initIcons()
initAnimations()
initScrollProgress()

document.querySelector('#current-year').textContent = new Date().getFullYear()