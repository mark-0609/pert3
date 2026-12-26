import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

export default {
  extends: DefaultTheme,
  enhanceApp({ router }) {
    if (typeof window === 'undefined') return
    router.onBeforeRouteChange = (to: string) => {
      // public/ 下的独立 HTML 不是 VitePress 路由，交给浏览器整页跳转
      if (/\/lessons\/[^/]+\.html$/.test(to)) {
        window.location.href = to
        return false
      }
    }
  }
} satisfies Theme
