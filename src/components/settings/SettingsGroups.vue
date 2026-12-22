<template>
  <div class="flex flex-col gap-2">
    <p class="text-muted text-sm">
      Extra attributes of a project can be used in project link templates.
    </p>

    <p v-if="groups.length === 0" class="text-muted text-sm py-3.5">
      no groups configured
    </p>

    <!-- A drag and drop list: only groups may be direct children of this element. -->
    <div ref="list" class="w-full">
      <section v-for="(group, index) in groups" :key="group.uid" class="border-b border-default last:border-b-0">
        <div class="flex items-start gap-1 py-1.5">
          <DragHandle data-drag-handle="group" @move="moveGroup(index, $event)"/>
          <UButton
              class="mt-1" color="neutral" variant="ghost" size="xs" square
              icon="i-lucide:chevron-down" :ui="{leadingIcon: isExpanded(group.uid) ? 'rotate-180' : ''}"
              :aria-label="isExpanded(group.uid) ? 'Collapse group' : 'Expand group'"
              :aria-expanded="isExpanded(group.uid)"
              @click="toggleGroup(group.uid)"
          />
          <UFormField :name="`groups.${index}.name`" class="flex-1 min-w-0">
            <UInput v-model="group.name" placeholder="group name" aria-label="Group name" class="w-full"/>
          </UFormField>
          <span class="text-muted text-xs shrink-0 py-2">{{ projectCount(group.projects.length) }}</span>
          <UButton
              color="error" variant="ghost" icon="i-solar:trash-bin-trash-linear"
              aria-label="Remove group" @click="removeGroup(index)"
          />
        </div>

        <div v-show="isExpanded(group.uid)" class="pb-4">
          <div class="ml-4 pl-4 border-l border-default">
            <SettingsProjectList
                v-model="group.projects" :name-prefix="`groups.${index}`" @changed="emit('changed')"
            />
          </div>
        </div>
      </section>
    </div>

    <UButton
        class="self-start" color="secondary" variant="link"
        icon="i-solar:add-circle-linear" label="add group" @click="addGroup()"
    />
  </div>
</template>

<script setup lang="ts">
import {onBeforeUnmount, ref, watch} from 'vue'
import {animations, tearDown} from '@formkit/drag-and-drop'
import {dragAndDrop} from '@formkit/drag-and-drop/vue'
import {ConfigGroup} from '../../model/settings.ts'

const groups = defineModel<ConfigGroup[]>({required: true})

const emit = defineEmits(['changed'])

const list = ref<HTMLElement | null>(null)

// the library sorts the model itself: it assigns the new order to the ref
dragAndDrop({
  parent: list,
  values: groups,
  dragHandle: '[data-drag-handle="group"]',
  draggingClass: 'opacity-40',
  plugins: [animations()],
  onSort: () => emit('changed'),
})

onBeforeUnmount(() => {
  if (list.value) {
    tearDown(list.value)
  }
})

// a reloaded list opens every group, a reordered one keeps its state
const expanded = ref(new Set<number>())
let knownUids = new Set<number>()

watch(groups, (value) => {
  if (!value.some((group) => knownUids.has(group.uid))) {
    expanded.value = new Set(value.map((group) => group.uid))
  }
  knownUids = new Set(value.map((group) => group.uid))
}, {immediate: true})

defineExpose({
  expandAll: () => {
    expanded.value = new Set(groups.value.map((group) => group.uid))
  },
})

function projectCount(count: number): string {
  return `${count} ${count === 1 ? 'project' : 'projects'}`
}

function isExpanded(uid: number): boolean {
  return expanded.value.has(uid)
}

function toggleGroup(uid: number) {
  if (isExpanded(uid)) {
    expanded.value.delete(uid)
  } else {
    expanded.value.add(uid)
  }
}

function addGroup() {
  const group = new ConfigGroup()
  groups.value.push(group)
  expanded.value.add(group.uid)
  emit('changed')
}

function removeGroup(index: number) {
  groups.value.splice(index, 1)
  emit('changed')
}

function moveGroup(index: number, offset: number) {
  const group = groups.value[index]
  const neighbour = groups.value[index + offset]
  if (!group || !neighbour) {
    return
  }
  groups.value[index] = neighbour
  groups.value[index + offset] = group
  emit('changed')
}

</script>
