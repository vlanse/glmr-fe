import {defineStore} from 'pinia'
import {useStorage} from '@vueuse/core'

export const useGroupMute = defineStore('groupMute', {
    state: () => {
        return {
            muted: useStorage('mutedGroupsStorage', [] as string[], localStorage),
        }
    },
    getters: {
        isMuted: (state) => (name: string) => {
            return state.muted.includes(name)
        },
    },
    actions: {
        toggle(name: string) {
            this.muted = this.isMuted(name) ? this.muted.filter((muted) => muted !== name) : [...this.muted, name]
        },
    },
})
