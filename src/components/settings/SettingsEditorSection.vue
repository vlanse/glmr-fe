<template>
  <div class="flex flex-col gap-3">
    <p class="text-muted text-sm">
      The editor is used to open the code of the corresponding project from its merge requests.
      For that a project needs its local path.
    </p>

    <UFormField
        label="Command" :name="SETTINGS_FIELD.editorCmd" class="max-w-xl"
        help="Optional. {project_path} is replaced with the local path of the project."
    >
      <UInput v-model="editor.cmd" placeholder="/bin/my-favourite-editor {project_path}" class="w-full"/>
    </UFormField>
  </div>
</template>

<script setup lang="ts">
import type {ConfigEditor} from '../../model/settings.ts'
import {SETTINGS_FIELD} from '../../domain/settings.ts'

const editor = defineModel<ConfigEditor>({required: true})
</script>
