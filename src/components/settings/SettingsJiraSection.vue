<template>
  <UFormField
      label="URL" :name="SETTINGS_FIELD.jiraUrl" class="max-w-xl"
      help="Optional. Issues linked to merge requests open there."
  >
    <UInput v-model="jira.url" placeholder="https://jira.domain" class="w-full"/>
  </UFormField>
</template>

<script setup lang="ts">
import type {ConfigJira} from '../../model/settings.ts'
import {SETTINGS_FIELD} from '../../domain/settings.ts'

const jira = defineModel<ConfigJira>({required: true})
</script>
