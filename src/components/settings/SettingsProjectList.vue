<template>
  <div class="flex flex-col gap-2">
    <div class="project-line text-muted text-xs">
      <span>
        Project name<span class="text-error ms-0.5">*</span>
      </span>
      <span>
        GitLab ID<span class="text-error ms-0.5">*</span>
      </span>
      <span class="inline-flex items-center gap-1">
        Local path
        <!-- UTooltip is a single line by default -->
        <UTooltip
            :text="localPathHint"
            :ui="{content: 'z-[60] max-w-72 h-auto', text: 'whitespace-normal break-words'}"
        >
          <UIcon name="i-solar:info-circle-linear" class="size-4"/>
        </UTooltip>
      </span>
      <span/>
      <span/>
    </div>

    <div class="flex flex-col gap-4">
      <SettingsProject
          v-for="(project, index) in projects" :key="project.uid"
          :model-value="project" :name-prefix="`${namePrefix}.projects.${index}`"
          @remove="remove(index)" @changed="emit('changed')"
      />
    </div>

    <UButton
        class="self-start" color="secondary" variant="link"
        icon="i-solar:add-circle-linear" label="add project" @click="add()"
    />
  </div>
</template>

<script setup lang="ts">
import {ConfigProject} from '../../model/settings.ts'

// a project edits its model in place: nothing to bind back
const projects = defineModel<ConfigProject[]>({required: true})

const props = defineProps({
  namePrefix: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['changed'])

const localPathHint = 'Local path of the project. It is only needed to open a merge request in the editor: ' +
    'the command gets it in place of {project_path}, the JetBrains integration finds the project in the IDE by it.'

function add() {
  projects.value.push(new ConfigProject())
  emit('changed')
}

function remove(index: number) {
  projects.value.splice(index, 1)
  emit('changed')
}

</script>
