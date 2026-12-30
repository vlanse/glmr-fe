<template>
  <div class="flex flex-col gap-3 max-w-3xl">
    <p class="text-muted text-sm">
      The links are available on the merge requests of the corresponding projects.
      A template may use project attributes in braces, i.e. <code>https://test.com/{id}/{other_id}</code>;
      a project without such an attribute gets no link.
    </p>

    <div v-if="links.length > 0" :class="linksGrid" class="text-muted text-xs">
      <span>Display name</span>
      <span>Template</span>
      <span/>
    </div>

    <div v-for="(link, index) in links" :key="link.uid" :class="linksGrid">
      <UFormField :name="`projectLinks.${index}.displayName`">
        <UInput v-model="link.displayName" placeholder="Some site" class="w-full"/>
      </UFormField>
      <UFormField :name="`projectLinks.${index}.template`">
        <UInput v-model="link.template" placeholder="https://test.com/{id}" class="w-full"/>
      </UFormField>
      <UButton
          color="error" variant="ghost" icon="i-solar:trash-bin-trash-linear"
          aria-label="Remove link" @click="removeLink(index)"
      />
    </div>

    <UButton
        class="self-start" color="secondary" variant="link"
        icon="i-solar:add-circle-linear" label="add link" @click="addLink()"
    />
  </div>
</template>

<script setup lang="ts">
import {ConfigProjectLink} from '../../model/settings.ts'

const links = defineModel<ConfigProjectLink[]>({required: true})

const emit = defineEmits(['changed'])

const linksGrid = 'grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] gap-2 items-start'

function addLink() {
  links.value.push(new ConfigProjectLink())
  emit('changed')
}

function removeLink(index: number) {
  links.value.splice(index, 1)
  emit('changed')
}

</script>
