export function initContactForm() {
  const form = document.querySelector('#contact-form')
  const status = form?.querySelector('.form-status')
  if (!form || !status) return

  form.addEventListener('submit', (event) => {
    event.preventDefault()

    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    status.classList.remove('error')

    if (!name || !email || !subject || !message) {
      status.classList.add('error')
      status.textContent = 'Please complete every field.'
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.classList.add('error')
      status.textContent = 'Please enter a valid email address.'
      return
    }

    const recipient = 'iqtedar555@gmail.com'
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    status.textContent = 'Validated. Opening your email application…'
    window.location.href = mailto
  })
}
