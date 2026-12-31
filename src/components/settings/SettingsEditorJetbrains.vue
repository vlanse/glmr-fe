<template>
  <div class="flex flex-col gap-3 max-w-3xl">
    <UFormField
        label="Checkout" class="flex items-start gap-3 max-w-xl"
        help="What the IDE does with the branch of the merge request."
        :ui="{wrapper: 'w-20 pt-1.5 shrink-0', container: 'mt-0'}"
    >
      <USelect v-model="checkout" :items="checkoutModes" class="w-64" :ui="{content: 'z-[60] w-72'}"/>
    </UFormField>

    <p v-if="verdict === 'unknown'" class="flex items-center gap-2 text-muted text-sm">
      <UIcon name="i-lucide:loader-circle" class="size-4 animate-spin"/>
      Asking the IDE…
    </p>

    <UAlert v-else v-bind="alert" orientation="horizontal" variant="subtle" :ui="{root: 'p-3'}">
      <template #actions>
        <UButton
            size="xs" color="neutral" variant="outline" label="Check again" :loading="checking" @click="check"
        />
        <UButton
            size="xs" color="neutral" variant="ghost" icon="i-solar:question-circle-linear"
            :aria-label="noticeVisible ? 'Hide how to install the plugin' : 'How to install the plugin'"
            @click="toggleNotice"
        />
      </template>
    </UAlert>

    <div v-if="noticeVisible" class="pl-3 border-l-2 border-default text-sm text-muted">
      <p>
        Install the plugin: in the IDE open "Settings | Plugins | ⚙ | Manage Plugin Repositories", add repository
        <span class="inline-flex items-center gap-1">
          <code>{{ pluginRepositoryUrl }}</code>
          <UButton
              :color="copied ? 'success' : 'neutral'" variant="link" size="xs"
              icon="i-solar:copy-line-duotone" aria-label="Copy the plugin repository URL"
              @click="copy()"
          />
        </span><br/>
        and install GLMR Bridge plugin from the Marketplace. glmr has to be running at that moment.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import {computed, ref, watch} from 'vue'
import {useClipboard} from '@vueuse/core'

import {pluginRepositoryUrl} from '../../api/editor.ts'
import {CHECKOUT_MODES, DEFAULT_CHECKOUT} from '../../domain/settings.ts'
import {useEditorStatus} from '../../composables/useEditorStatus.ts'
import type {ConfigEditor} from '../../model/settings.ts'

const props = defineProps({
  // the tab is the shown one
  active: {
    type: Boolean,
    default: false,
  },
})

const editor = defineModel<ConfigEditor>({required: true})

// a value of the file that is not known here is kept and shown as it is
const checkoutModes = computed(() => {
  const current = editor.value.param.checkout ?? ''
  return current === '' || CHECKOUT_MODES.some((mode) => mode.value === current)
      ? CHECKOUT_MODES
      : [{value: current, label: current}, ...CHECKOUT_MODES]
})

const checkout = computed({
  get: () => editor.value.param.checkout || DEFAULT_CHECKOUT,
  set: (value) => {
    editor.value.param.checkout = value
  },
})

const {verdict, reason, checking, check} = useEditorStatus('jetbrains-bridge')
const ready = computed(() => verdict.value === 'ready')

const alert = computed(() => ready.value
    ? {
      color: 'success',
      icon: 'i-solar:check-circle-linear',
      title: 'Ready: a JetBrains IDE is running with the GLMR Bridge plugin',
    }
    : {
      color: 'error',
      icon: 'i-solar:danger-circle-linear',
      title: 'Not ready',
      description: reason.value,
    },
)

// the notice is for the integration that is not set up yet: shown while it is not ready, folded
// once it is. The button goes against that until the next verdict.
const noticeOverride = ref<boolean | null>(null)
const noticeVisible = computed(() => noticeOverride.value ?? verdict.value === 'failed')

watch(verdict, () => {
  noticeOverride.value = null
})

// once on every opening of the tab: the panels of the tabs stay mounted
watch(() => props.active, (active) => {
  if (active) {
    check()
  }
}, {immediate: true})

const {copy, copied} = useClipboard({source: pluginRepositoryUrl, copiedDuring: 2000})

function toggleNotice() {
  noticeOverride.value = !noticeVisible.value
}
</script>
