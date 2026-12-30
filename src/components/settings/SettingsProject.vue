<template>
  <div class="flex flex-col gap-2">
    <div class="project-line">
      <UFormField :name="`${namePrefix}.name`">
        <UInput v-model="project.name" placeholder="project name" class="w-full"/>
      </UFormField>
      <UFormField :name="`${namePrefix}.id`">
        <UInputNumber
            v-model="project.id" :min="1" placeholder="id" class="w-full"
            :increment="false" :decrement="false"
            :format-options="{useGrouping: false}" :ui="{base: 'text-left'}"
        />
      </UFormField>
      <UFormField :name="`${namePrefix}.path`">
        <UInput v-model="project.path" placeholder="~/src/project" class="w-full"/>
      </UFormField>
      <UButton
          color="secondary" variant="ghost" class="justify-center"
          :label="`attributes (${project.attrs.length})`" @click="toggleAttrs()"
      />
      <UButton
          color="error" variant="ghost" icon="i-solar:trash-bin-trash-linear"
          aria-label="Remove project" @click="emit('remove')"
      />
    </div>

    <div v-if="attrsOpen" class="ml-4 pl-4 border-l border-default flex flex-col gap-2">
      <div v-for="(attr, attrIndex) in project.attrs" :key="attr.uid" class="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] gap-2 items-start">
        <UFormField :name="`${namePrefix}.attrs.${attrIndex}.key`">
          <UInput v-model="attr.key" placeholder="attribute" class="w-full"/>
        </UFormField>
        <UInput v-model="attr.value" placeholder="value" class="w-full"/>
        <UButton
            color="error" variant="ghost" icon="i-solar:trash-bin-trash-linear"
            aria-label="Remove attribute" @click="removeAttr(attrIndex)"
        />
      </div>

      <UButton
          class="self-start" color="secondary" variant="link"
          icon="i-solar:add-circle-linear" label="add attribute" @click="addAttr()"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import {ConfigProjectAttr} from '../../model/settings.ts'
import type {ConfigProject} from '../../model/settings.ts'

const project = defineModel<ConfigProject>({required: true})

const props = defineProps({
  namePrefix: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['remove', 'changed'])

const attrsOpen = ref(false)

function toggleAttrs() {
  attrsOpen.value = !attrsOpen.value
}

function addAttr() {
  project.value.attrs.push(new ConfigProjectAttr())
  emit('changed')
}

function removeAttr(index: number) {
  project.value.attrs.splice(index, 1)
  emit('changed')
}

</script>
