// Use the same preference as the rest of zhenchyi.com.
const root = document.documentElement
try {
  if (localStorage.getItem('zc-theme') === 'light') root.dataset.theme = 'light'
} catch {}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('#theme-toggle')
  function updateButton() {
    const light = root.dataset.theme === 'light'
    button.textContent = light ? '☀️' : '🌙'
    button.setAttribute('aria-label', light ? 'Use dark mode' : 'Use light mode')
  }
  updateButton()
  button.hidden = false
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
    updateButton()
    try { localStorage.setItem('zc-theme', root.dataset.theme) } catch {}
  })
})
