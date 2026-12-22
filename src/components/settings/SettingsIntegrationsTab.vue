<template>
  <div class="flex flex-col gap-4">
    <section class="flex flex-col gap-3">
      <h3 class="font-semibold text-highlighted">JIRA</h3>
      <SettingsJiraSection v-model="jira"/>
    </section>

    <USeparator/>

    <section class="flex flex-col gap-3">
      <h3 class="font-semibold text-highlighted">Editor</h3>
      <SettingsEditorSection v-model="editor"/>
    </section>

    <USeparator/>

    <section class="flex flex-col gap-3">
      <h3 class="font-semibold text-highlighted">Project links</h3>
      <SettingsProjectLinks v-model="projectLinks" @changed="emit('changed')"/>
    </section>
  </div>
</template>

<script setup lang="ts">
import type {ConfigEditor, ConfigJira, ConfigProjectLink} from '../../model/settings.ts'

const jira = defineModel<ConfigJira>('jira', {required: true})
const editor = defineModel<ConfigEditor>('editor', {required: true})
const projectLinks = defineModel<ConfigProjectLink[]>('projectLinks', {required: true})

const emit = defineEmits(['changed'])
</script>
