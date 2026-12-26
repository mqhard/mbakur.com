import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// النسخة القديمة من الموقع، تُنشر على mbakur.com/old
const BASE = '/old/'

// ملفات public مكتوبة في الكود بمسار يبدأ من الجذر، فنضيف لها /old وقت البناء
const prefixPublic = {
  name: 'prefix-public',
  enforce: 'pre',
  transform(code, id) {
    if (!id.includes('/src/')) return null
    return code.replace(/(["'`(])\/(images\/|hero-|1\.jpg|personal-banner|icons\.svg)/g, `$1${BASE}$2`)
  },
}

// https://vite.dev/config/
export default defineConfig({
  base: BASE,
  plugins: [prefixPublic, react()],
})
