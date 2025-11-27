import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // โหลด env ทั้งหมด (รวมถึงที่ตั้งใน Vercel)
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    define: {
      // Polyfill process.env สำหรับ Client-side ให้ใช้งานได้เหมือน Node.js
      // รองรับทั้งชื่อ API_KEY ตรงๆ (Vercel) หรือ VITE_API_KEY (Local)
      'process.env.API_KEY': JSON.stringify(env.API_KEY || env.VITE_API_KEY),
    }
  }
})