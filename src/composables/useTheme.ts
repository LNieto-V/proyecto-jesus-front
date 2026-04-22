import { ref, onMounted } from 'vue'

export function useTheme() {
  const isDark = ref(false)

  function apply(dark: boolean) {
    isDark.value = dark
    document.body.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }

  function toggle() {
    apply(!isDark.value)
  }

  onMounted(() => {
    const saved = localStorage.getItem('theme')
    apply(saved === 'dark')
  })

  return { isDark, toggle }
}
