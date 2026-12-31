import type {Plugin} from 'vite'
import {getIcons} from '@iconify/utils'
import type {IconifyJSON} from '@iconify/vue'

// the typed entries rather than icons.json: the IDE's language service types the 12 MB solar JSON module as {}
import {icons as solar} from '@iconify-json/solar'
import {icons as iconoir} from '@iconify-json/iconoir'
import {icons as lucide} from '@iconify-json/lucide'

// Icons are bundled into the app (see src/icons.ts) instead of being fetched from
// api.iconify.design at runtime. Names are given without the collection prefix.
// When adding an icon to the app, add its name here — a missing name falls back to a CDN fetch.
const NEEDED_ICONS: Record<string, { collection: IconifyJSON, names: string[] }> = {
    solar: {
        collection: solar,
        names: [
            'sun-linear', 'moon-stars-linear', // theme toggle, referenced again in ui.icons of vite.config.ts
            'add-circle-linear',
            'arrow-right-up-linear',
            'bell-line-duotone',
            'bell-off-line-duotone',
            'bolt-linear',
            'chat-square-check-line-duotone',
            'chat-square-line-line-duotone',
            'chat-square-question-mark-line-duotone',
            'check-circle-linear',
            'cloud-bolt-minimalistic-line-duotone',
            'confetti-line-duotone',
            'copy-line-duotone',
            'crown-linear',
            'danger-circle-linear',
            'documents-linear',
            'filter-linear',
            'flame-line-duotone',
            'gift-line-duotone',
            'grip-vertical-linear',
            'heart-broken-linear',
            'hourglass-line-duotone',
            'info-circle-linear',
            'layers-line-duotone',
            'meditation-round-line-duotone',
            'paper-bin-line-duotone',
            'question-circle-linear',
            'refresh-linear',
            'settings-linear',
            'square-share-line-linear',
            'stop-circle-line-duotone',
            'trash-bin-trash-linear',
        ],
    },
    iconoir: {
        collection: iconoir,
        names: ['warning-triangle'],
    },
    lucide: {
        collection: lucide,
        names: [ // default icons of Nuxt UI components used in the app
            'arrow-up',
            'arrow-down',
            'arrow-up-right',
            'chevron-down',
            'check',
            'circle-alert',
            'loader-circle', // UButton while loading
            'x', // Modal close button, tag delete in InputTags, Toast close button
        ],
    },
}

const VIRTUAL_MODULE_ID = 'virtual:icons'
const RESOLVED_VIRTUAL_MODULE_ID = '\0' + VIRTUAL_MODULE_ID

// Serves the icon subset above as a virtual module, so that only the listed icons
// end up in the bundle instead of the full @iconify-json collections.
export function iconsSubsetPlugin(): Plugin {
    return {
        name: 'icons-subset',
        resolveId(id) {
            return id === VIRTUAL_MODULE_ID ? RESOLVED_VIRTUAL_MODULE_ID : null
        },
        load(id) {
            if (id !== RESOLVED_VIRTUAL_MODULE_ID) {
                return
            }
            const collections: IconifyJSON[] = []
            for (const [prefix, {collection, names}] of Object.entries(NEEDED_ICONS)) {
                const subset = getIcons(collection, names)
                if (subset === null) {
                    this.error(`icons-subset: collection "${prefix}" produced an empty subset`)
                    continue
                }
                const bundled = Object.keys(subset.icons).concat(Object.keys(subset.aliases ?? {}))
                const missing = names.filter((name) => !bundled.includes(name))
                if (missing.length > 0) {
                    this.warn(`icons-subset: not found in "${prefix}" (would fall back to CDN): ${missing.join(', ')}`)
                }
                collections.push(subset)
            }
            return `export default ${JSON.stringify(collections)}`
        },
    }
}
