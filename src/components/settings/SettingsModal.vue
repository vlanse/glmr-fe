<template>
  <UModal
      v-model:open="open"
      title="Settings"
      :dismissible="!dirty"
      :ui="{overlay: 'z-50', content: 'z-50 max-w-4xl h-[min(70vh,42rem)]', body: 'flex flex-col overflow-hidden'}"
      @close:prevent="onClosePrevent"
  >
    <template #description>
      <span class="inline-flex items-center gap-1">
        <span>{{ config.configPath }}</span>
        <UButton
            :color="copied ? 'success' : 'neutral'" variant="link" size="xs"
            icon="i-solar:copy-line-duotone" aria-label="Copy the path of the config file"
            :disabled="config.configPath === ''" @click="copy(config.configPath)"
        />
      </span>
    </template>

    <template #body>
      <!-- the body does not scroll: the tab panels do (see SettingsForm) -->
      <div v-if="loading" class="flex flex-col gap-4">
        <USkeleton class="h-8 w-full"/>
        <USkeleton class="h-8 w-full"/>
        <USkeleton class="h-8 w-2/3"/>
      </div>

      <div v-else-if="loadError !== ''" class="flex flex-col gap-3 items-start">
        <p class="text-error">failed to load settings</p>
        <pre class="text-wrap text-sm text-muted">{{ loadError }}</pre>
        <UButton color="secondary" variant="outline" @click="load()">retry</UButton>
      </div>

      <SettingsForm v-else ref="form" v-model:state="config" @submit="save"/>
    </template>

    <template #footer="{ close }">
      <UButton color="secondary" variant="ghost" :disabled="!dirty || saving" @click="reset()">reset</UButton>
      <div class="flex-1"/>
      <UButton color="secondary" variant="ghost" :disabled="saving" @click="close">cancel</UButton>
      <UButton :disabled="saving || loading || loadError !== ''" @click="form?.submit()">save</UButton>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import {ref, watch} from 'vue'
import {useClipboard} from '@vueuse/core'

import {useSettingsForm} from '../../composables/useSettingsForm.ts'

const open = defineModel('open', {default: false})

const emit = defineEmits(['saved'])

const {
  config, loading, loadError, saving, dirty, load,
  reset: resetSettings, save: saveSettings,
} = useSettingsForm()

const form = ref<{ submit(): void; clearErrors(): void } | null>(null)

const {copy, copied} = useClipboard({copiedDuring: 2000})

// read anew on every open: the file may have been edited meanwhile
watch(open, (value) => {
  if (value) {
    load()
  }
})

async function save() {
  if (await saveSettings()) {
    emit('saved')
    open.value = false
  }
}

function reset() {
  resetSettings()
  form.value?.clearErrors()
}

function onClosePrevent() {
  useToast().add({
    title: 'Unsaved changes',
    description: 'Save them or press cancel to discard.',
    color: 'warning',
  })
}

</script>
