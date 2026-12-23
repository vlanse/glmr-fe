<template>
  <UFormField
      :name="name" label="Command" class="flex items-start gap-3 max-w-xl"
      help="{project_path} is replaced with the local path of the project."
      :ui="{wrapper: 'w-20 pt-1.5 shrink-0', container: 'mt-0'}"
  >
    <UInput v-model="cmd" placeholder="/bin/my-favourite-editor {project_path}" class="w-full"/>
  </UFormField>
</template>

<script setup lang="ts">
import {computed} from 'vue'
import type {ConfigEditor} from '../../model/settings.ts'

defineProps({
  // the entry is found by its place in the list, so the form names the field
  name: {
    type: String,
    required: true,
  },
})

const editor = defineModel<ConfigEditor>({required: true})

const cmd = computed({
  get: () => editor.value.param.cmd ?? '',
  set: (value) => {
    editor.value.param.cmd = value
  },
})
</script>
