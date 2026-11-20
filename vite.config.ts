import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'
import {iconsSubsetPlugin} from './plugins/icons-subset'

// https://vite.dev/config/
export default defineConfig(
    {
        plugins: [
            iconsSubsetPlugin(),
            vue(),
            ui(
                {
                    ui: {
                        icons: {
                            light: 'i-solar-sun-linear',
                            dark: 'i-solar-moon-stars-linear'
                        }
                    }
                }
            ),
        ],
    },
)
