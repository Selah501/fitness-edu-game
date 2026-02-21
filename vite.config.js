import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '')
    return {
        plugins: [react()],
        build: {
            outDir: 'dist'
        },
        define: {
            'import.meta.env.VITE_PAYPAL_CLIENT_ID': JSON.stringify(
                env.VITE_PAYPAL_CLIENT_ID || ''
            ),
            'import.meta.env.VITE_PAYPAL_ENV': JSON.stringify(
                env.VITE_PAYPAL_ENV || 'sandbox'
            ),
        }
    }
})
