import type { UserConfigExport } from 'vite'
import { categoriesPlugin } from './.vitepress/plugin/categories'


export default (): UserConfigExport => {
  return {
    server: {
      port: 1216
    },
    optimizeDeps: {
      exclude: ['vitepress']
    },
    plugins: [
      categoriesPlugin()
    ]
  }
}
