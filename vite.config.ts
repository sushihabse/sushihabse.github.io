import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// One spelling of the Windows drive letter ("e:" vs "E:"), or React gets bundled twice.
const root = fileURLToPath(new URL('./', import.meta.url)).replace(/^[a-z]:/, drive => drive.toUpperCase())

export default defineConfig({ root, base: '/', plugins: [react()] })
