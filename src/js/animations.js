import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initAnimations() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reducedMotion) return

  gsap.from('.hero-eyebrow', { y: 18, opacity: 0, duration: 0.7, delay: 0.15 })
  gsap.from('.hero h1', { y: 28, opacity: 0, duration: 0.85, delay: 0.25 })
  gsap.from('.hero-intro', { y: 20, opacity: 0, duration: 0.75, delay: 0.38 })
  gsap.from('.hero-actions', { y: 16, opacity: 0, duration: 0.65, delay: 0.48 })
  gsap.from('.technology-list', { y: 12, opacity: 0, duration: 0.55, delay: 0.58 })
  gsap.from('.profile-frame', { scale: 0.94, opacity: 0, duration: 1, delay: 0.35 })

  gsap.to('.chip-top', { y: -10, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
  gsap.to('.chip-bottom', { y: 8, duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut' })
  gsap.to('.orbit-one', { rotation: 18, duration: 14, repeat: -1, yoyo: true, ease: 'sine.inOut' })
  gsap.to('.orbit-two', { rotation: -12, duration: 12, repeat: -1, yoyo: true, ease: 'sine.inOut' })

  gsap.utils.toArray('.section-heading, .about-copy, .experience-card, .education-card, .certificate-placeholder, .contact-copy, .contact-form').forEach((element) => {
    gsap.from(element, {
      y: 34,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
      scrollTrigger: { trigger: element, start: 'top 82%', once: true },
    })
  })

  gsap.from('.project-card', {
    y: 40,
    opacity: 0,
    duration: 0.7,
    stagger: 0.12,
    ease: 'power2.out',
    scrollTrigger: { trigger: '#projects-grid', start: 'top 82%', once: true },
  })

  gsap.from('.skill-category', {
    y: 24,
    opacity: 0,
    duration: 0.55,
    stagger: 0.08,
    ease: 'power2.out',
    scrollTrigger: { trigger: '#skills-grid', start: 'top 82%', once: true },
  })
}
