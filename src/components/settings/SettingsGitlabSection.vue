<template>
  <div class="flex flex-col gap-4 max-w-xl">
    <UFormField label="URL" :name="SETTINGS_FIELD.gitlabUrl" required>
      <UInput v-model="gitlab.url" placeholder="https://gitlab.com" class="w-full"/>
    </UFormField>

    <UFormField label="Token" :name="SETTINGS_FIELD.gitlabToken">
      <UInput v-model="gitlab.token" type="password" autocomplete="off" placeholder="not set" class="w-full"/>
      <template #help>
        <span class="flex flex-col gap-1">
          <span>The current token is kept unless a new one is entered.</span>
          <ULink v-if="tokensUrl !== ''" :to="tokensUrl" target="_blank" external class="inline-flex items-center gap-1 text-primary">
            Create a token on the Personal access tokens page
            <UIcon name="i-solar:arrow-right-up-linear" class="size-4"/>
          </ULink>
        </span>
      </template>
    </UFormField>

    <UFormField
        label="Bots" :name="SETTINGS_FIELD.gitlabBots"
        help="Comments of these users are not counted."
    >
      <UInputTags v-model="gitlab.bots" placeholder="renovate-bot, danger-bot" class="w-full"/>
    </UFormField>

    <UFormField :name="SETTINGS_FIELD.showStarred">
      <USwitch
          v-model="showStarred" label="Show starred projects"
          description="Starred projects are added as a separate group."
      />
    </UFormField>
  </div>
</template>

<script setup lang="ts">
import {computed} from 'vue'
import {SETTINGS_FIELD, tokensPageUrl} from '../../domain/settings.ts'
import type {ConfigGitlab} from '../../model/settings.ts'

const gitlab = defineModel<ConfigGitlab>('gitlab', {required: true})
const showStarred = defineModel<boolean>('showStarred', {required: true})

const tokensUrl = computed(() => tokensPageUrl(gitlab.value.url))
</script>
