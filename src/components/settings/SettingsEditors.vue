<template>
  <div class="flex flex-col gap-3 max-w-3xl">
    <p class="text-muted text-sm">
      Integrations below open selected merge request (or its project) in chosen editor.
      Local path needs to be specified for a project.
    </p>

    <UFormField label="Active integration">
      <URadioGroup v-model="activeKind" :items="EDITOR_KINDS"/>
    </UFormField>

    <SettingsEditorBasic v-if="activeKind === 'basic' && basic" :model-value="basic" :name="basicCmdField"/>
    <SettingsEditorJetbrains
        v-else-if="activeKind === 'jetbrains-bridge' && jetbrains"
        :model-value="jetbrains" :active="active"
    />
    <p v-else-if="activeKind === undefined" class="text-muted text-sm">
      Choose an integration to open merge requests in an editor.
    </p>
  </div>
</template>

<script setup lang="ts">
import {computed} from 'vue'

import type {ConfigEditor, EditorKind} from '../../model/settings.ts'
import {activateEditor, activeEditorKind, EDITOR_KINDS, editorParamField} from '../../domain/settings.ts'

// the tab is the shown one: the status of an integration is checked on that
defineProps({
  active: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['changed'])

const editors = defineModel<ConfigEditor[]>({required: true})

// every kind has its entry: the list is completed when the settings are loaded
const basic = computed(() => editors.value.find((editor) => editor.kind === 'basic'))
const jetbrains = computed(() => editors.value.find((editor) => editor.kind === 'jetbrains-bridge'))

// undefined: no integration is enabled, then none of them is checked
const activeKind = computed<EditorKind | undefined>({
  get: () => activeEditorKind(editors.value) ?? undefined,
  set: (kind) => {
    activateEditor(editors.value, kind ?? null)
    emit('changed')
  },
})

const basicCmdField = computed(() => {
  const index = basic.value ? editors.value.indexOf(basic.value) : -1
  return index >= 0 ? editorParamField(index, 'cmd') : ''
})
</script>
