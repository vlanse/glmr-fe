<template>
  <UTooltip :text="label" :ui="{content: 'z-25'}">
    <UButton
        color="neutral"
        variant="ghost"
        :icon="muted ? 'i-solar:bell-off-line-duotone' : 'i-solar:bell-line-duotone'"
        :aria-label="label"
        @click.stop="groupMute.toggle(name)"
    />
  </UTooltip>
</template>

<script setup lang="ts">
import {computed} from 'vue'
import {useGroupMute} from '../stores/groupMute.ts'

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
})

const groupMute = useGroupMute()
const muted = computed(() => groupMute.isMuted(props.name))
const label = computed(() => muted.value ? 'unmute notifications' : 'mute notifications')
</script>
