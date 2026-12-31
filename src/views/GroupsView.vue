<template>
  <div class="flex flex-col">
    <UProgress v-model="progress" class="mb-1 sticky top-10 z-11" size="xs"/>
    <div class="flex justify-center">
      <UAccordion
          :items="groups"
          type="multiple"
          class="min-w-full md:w-3/4 md:min-w-250 lg:w-2/3 lg:min-w-250"
          v-model="activeGroups"
          :ui="{
          content:'overflow-clip',
          header:'sticky top-10 bg-default z-10 h-10 flex border-b border-default',
          item: 'border-0',
        }"
      >
        <template #leading="{ item }">
          <GroupMute :name="item.name"/>
        </template>

        <template #default="{ item }">
          <div class="flex flex-row justify-center ml-2 gap-5 items-center">
            <div class="justify-self-center text-left p-1 min-w-40">{{ item.name }}</div>

            <USeparator orientation="vertical" class="h-7 max-w-2"/>

            <div class="flex flex-row justify-center items-center mt-1 gap-3">
              <Counter
                  :visible=item.summary.visible
                  :total=item.summary.total
                  icon="i-solar:layers-line-duotone"
                  iconClass="h-5"
                  tooltip="totalMRs"
              />
              <Counter
                  :visible=item.summary.overdueVisible
                  :total=item.summary.overdue
                  icon="i-solar:flame-line-duotone"
                  iconClass="text-error"
                  tooltip="overdue MRs"
              />
              <Counter
                  :visible=item.summary.draftVisible
                  :total=item.summary.draft
                  icon="i-solar:paper-bin-line-duotone"
                  iconClass="text-neutral"
                  tooltip="draft MRs"
              />
              <Counter
                  v-if="useMrUpdate().countFreshMRs(item.mergeRequests)>0"
                  :visible=useMrUpdate().countFreshMRs(item.mergeRequests)
                  :total=useMrUpdate().countFreshMRs(item.mergeRequests)
                  icon="i-solar:bolt-linear"
                  iconClass="text-warning"
                  tooltip="new MRs"
              />


            </div>
          </div>
        </template>

        <template #body="{ item }">
          <div class="mr-2 ml-2">
            <MergeRequests :mrs="item.mergeRequests"/>
          </div>
        </template>

      </UAccordion>
    </div>
  </div>

</template>

<script setup lang="ts">

import {onMounted, ref, computed} from 'vue'
import {useFavicon, useIntervalFn, useNow} from '@vueuse/core'
import {Group, MergeRequest} from '../model/mr.ts'
import {getMergeRequests} from '../api/mr.ts'
import {apiErrorMessage} from '../api/client.ts'
import {useWebNotification, useStorage} from '@vueuse/core'
import {useMrFilter} from "../stores/mrFilter.ts";
import {useMrUpdate} from "../stores/mrUpdate.ts";
import {useGroupMute} from "../stores/groupMute.ts";
import {useLogger} from "../composables/useLogger.ts";

const activeGroups = useStorage('activeGroups', [])
const groups = ref<Group[]>([])

const mrFilter = useMrFilter()
const mrUpdate = useMrUpdate()
const groupMute = useGroupMute()

const progress = ref<number | null>(0)

const error = ref<string>("")

const updateIntervalSeconds: number = 600

const now = computed<number>(() =>
    useNow({interval: 1000}).value.getTime() / 1000
)

// a muted group is out of the favicon chip as well as out of the notification
const favicon = computed(() => {
  const fresh = groups.value
      .filter((group) => !groupMute.isMuted(group.name))
      .reduce((count, group) => count + mrUpdate.countFreshMRs(group.mergeRequests), 0)
  return fresh == 0 ? 'logo.png' : 'logo-chip.png'
})
useFavicon(favicon)


const secondsSinceUpdate = computed<number>(() => {
  return Math.floor(now.value - lastSuccessUpdateAt.value.getTime() / 1000)
})

const secondsUntilUpdate = computed<number>(() => {
  return Math.floor(updateIntervalSeconds - (now.value - lastUpdateAttemptAt.value.getTime() / 1000))
})

const lastSuccessUpdateAt = ref<Date>(new Date())
const lastUpdateAttemptAt = ref<Date>(new Date())

defineExpose({
  reload,
  secondsSinceUpdate,
  secondsUntilUpdate,
  error,
})


function loadMergeRequests(): Promise<Group[]> {
  return getMergeRequests({
    showOnlyMine: mrFilter.showOnlyMine,
    skipApprovedByMe: mrFilter.skipApprovedByMe,
    butStillShowMine: mrFilter.butStillShowMine,
    doNotShowDrafts: mrFilter.doNotShowDrafts,
  })
}

const reloadActivityRunning = ref(false)

useIntervalFn(
    () => {
      const secondsUntilUpdate = Math.floor(updateIntervalSeconds - (new Date().getTime() - lastUpdateAttemptAt.value.getTime()) / 1000)
      useLogger().debug('trigger interval, seconds until update ' + secondsUntilUpdate)
      if (secondsUntilUpdate > 0 || reloadActivityRunning.value) {
        return
      }
      reload()
    },
    1000,
)

onMounted(() => {
  reload()
})

function reload() {
  if (reloadActivityRunning.value) {
    return
  }
  reloadActivityRunning.value = true

  progress.value = null

  useLogger().debug('start loading MRs')

  loadMergeRequests().then((res) => {
    groups.value = res

    let notify: boolean = false
    res.forEach((group: Group) => {
      const muted = groupMute.isMuted(group.name)
      group.mergeRequests.forEach((mr: MergeRequest) => {
        // a muted group still gets its freshness marks, it only stays out of the notification
        if (mrUpdate.addMRInfo(mr) && !muted) {
          notify = true
        }
      })
    })
    mrUpdate.cleanupOldMRs()

    if (notify) {
      const notification = useWebNotification({
        title: 'New MRs for review appeared',
        dir: 'auto', lang: 'en', renotify: false, tag: 'new mr',
      })
      if (notification.isSupported && notification.permissionGranted) {
        notification.show()
      }
    }

    useLogger().debug('updated MRs successfully')

    updateActivity('')
  }).catch((err: any) => {
    const msg = apiErrorMessage(err)
    const toast = useToast()
    toast.add({
      title: 'Error',
      description: msg,
    })

    useLogger().debug('error updating MRs: ' + msg)

    updateActivity(msg)
  })
}

function updateActivity(errMsg: string) {
  progress.value = 0
  error.value = errMsg

  lastUpdateAttemptAt.value = new Date()
  if (!errMsg) {
    lastSuccessUpdateAt.value = lastUpdateAttemptAt.value
  }
  reloadActivityRunning.value = false
}

</script>
