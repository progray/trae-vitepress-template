import type { UserConfigExport } from 'vite'
import UnoCSS from 'unocss/vite'

export default (): UserConfigExport => {
  return {
    server: {
      port: 1216
    },
    optimizeDeps: {
      exclude: ['vitepress']
    },
    plugins: [
      UnoCSS()
    ]
  }
}
