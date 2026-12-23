<template>
  <UForm
      ref="form"
      class="flex flex-col flex-1 min-h-0"
      :state="state"
      :validate="validateSettings"
      @submit="emit('submit')"
      @error="showFirstError"
  >
    <!-- the panels run under the padding of the body: their scrollbar sits on the edge of the modal -->
    <UTabs
        v-model="tab" :items="tabs" :unmount-on-hide="false"
        :ui="{
          root: 'my-0 flex-1 min-h-0 items-stretch',
          list: 'shrink-0',
          content: 'pt-2 flex-1 min-h-0 overflow-y-auto -mr-4 sm:-mr-6 pr-4 sm:pr-6',
        }"
    >
      <template #gitlab>
        <SettingsGitlabSection v-model:gitlab="state.gitlab" v-model:show-starred="state.showStarred"/>
      </template>

      <template #groups>
        <SettingsGroups ref="groupsEditor" v-model="state.groups" @changed="clearErrors"/>
      </template>

      <template #integrations>
        <SettingsIntegrationsTab
            v-model:jira="state.jira" v-model:editors="state.editors" v-model:project-links="state.projectLinks"
            :active="tab === 'integrations'"
            @changed="clearErrors"
        />
      </template>
    </UTabs>
  </UForm>
</template>

<script setup lang="ts">
import {computed, ref} from 'vue'
import type {FormError, FormErrorEvent, TabsItem} from '@nuxt/ui'

import type {Config} from '../../model/settings.ts'
import {validateSettings} from '../../domain/settings.ts'

const state = defineModel<Config>('state', {required: true})

// the event of UForm comes only once its validation held
const emit = defineEmits(['submit'])

const TABS = [
  {value: 'gitlab', label: 'GitLab', prefixes: ['gitlab.']},
  {value: 'groups', label: 'Projects', prefixes: ['groups.']},
  {value: 'integrations', label: 'Integrations', prefixes: ['jira.', 'editors.', 'projectLinks.']},
] as const

const tab = ref<string>(TABS[0].value)

interface FormApi {
  submit(): Promise<void>

  clear(): void

  errors: FormError[]
}

const form = ref<FormApi | null>(null)
const groupsEditor = ref<{ expandAll(): void } | null>(null)

const tabs = computed<TabsItem[]>(() => TABS.map(({value, label, prefixes}) => {
  const count = (form.value?.errors ?? []).filter((error) => prefixes.some((prefix) => error.name?.startsWith(prefix))).length
  return {
    value,
    // UTabs looks the panel up by item.slot, not by item.value
    slot: value,
    label,
    badge: count > 0 ? {label: count, color: 'error', variant: 'solid'} : undefined,
  }
}))

// submitted from the footer of the modal: Enter in an input saves nothing
defineExpose({
  submit: () => form.value?.submit(),
  clearErrors,
})

function showFirstError(event: FormErrorEvent) {
  const first = event.errors.find((error) => error.name)
  const name = first?.name
  if (!first || !name) {
    return
  }
  tab.value = TABS.find(({prefixes}) => prefixes.some((prefix) => name.startsWith(prefix)))?.value ?? tab.value
  if (name.startsWith('groups.')) {
    groupsEditor.value?.expandAll()
  }
  // wait for the groups to unfold (200ms): they move the field
  setTimeout(() => {
    const field = first.id ? document.getElementById(first.id) : null
    if (field) {
      scrollIntoPanel(field)
    }
  }, 250)
}

// not scrollIntoView: that may scroll the page behind the modal as well
function scrollIntoPanel(field: HTMLElement) {
  const panel = field.closest<HTMLElement>('[role=tabpanel]')
  if (!panel) {
    return
  }
  const offset = field.getBoundingClientRect().top - panel.getBoundingClientRect().top
  panel.scrollTop += offset - (panel.clientHeight - field.getBoundingClientRect().height) / 2
}

// the errors are named by row index: once rows change, they belong to rows that may be gone
function clearErrors() {
  form.value?.clear()
}

</script>
