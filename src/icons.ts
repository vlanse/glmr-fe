import {addCollection} from '@iconify/vue'
import bundledCollections from 'virtual:icons'

// Registers locally bundled icon subsets (see NEEDED_ICONS in vite.config.ts),
// so icons are never fetched from api.iconify.design at runtime.
for (const collection of bundledCollections) {
    addCollection(collection)
}
