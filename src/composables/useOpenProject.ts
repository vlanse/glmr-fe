import {ref} from 'vue'
import type {MergeRequest} from '../model/mr.ts'
import {openProject} from '../api/editor.ts'
import {apiErrorMessage} from '../api/client.ts'

// the state is created per call: every list owns the merge requests it shows
export function useOpenProject() {
    const opening = ref(new Set<string>())

    // true when the integration started opening: a refusal is reported to the user
    async function open(mr: MergeRequest): Promise<boolean> {
        const key = mrKey(mr)
        opening.value.add(key)
        try {
            await openProject(mr.project.id, mr.iid)
            return true
        } catch (err: any) {
            // the reason says what to do, i.e. start the IDE or install the plugin: it gets time to be read
            useToast().add({
                title: 'Could not open in the editor',
                description: apiErrorMessage(err),
                color: 'error',
                duration: 10_000,
            })
            return false
        } finally {
            opening.value.delete(key)
        }
    }

    return {isOpen: (mr: MergeRequest) => opening.value.has(mrKey(mr)), open}
}

function mrKey(mr: MergeRequest): string {
    return `${mr.project.id}_${mr.iid}`
}
