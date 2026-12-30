import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function apkHeadersPlugin() {
  const applyApkHeaders = (req, res, next) => {
    const url = req.url ? req.url.split('?')[0] : ''
    if (url === '/RUPPPay.apk') {
      req.url = '/downloads/app-release.apk'
    }
    if (url.endsWith('.apk')) {
      res.setHeader('Content-Type', 'application/vnd.android.package-archive')
      res.setHeader('Content-Disposition', 'attachment; filename="RUPP-Pay.apk"')
      res.setHeader('X-Content-Type-Options', 'nosniff')
    }
    next()
  }

  return {
    name: 'apk-download-headers',
    configureServer(server) {
      server.middlewares.use(applyApkHeaders)
    },
    configurePreviewServer(server) {
      server.middlewares.use(applyApkHeaders)
    },
  }
}

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), apkHeadersPlugin()],
})
