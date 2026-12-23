import {ref} from 'vue'
import type {EditorKind} from '../model/settings.ts'
import {getEditorStatus} from '../api/editor.ts'
import {apiErrorMessage} from '../api/client.ts'

export type EditorStatusVerdict = 'unknown' | 'ready' | 'failed'

// the state is created per call: the settings own one instance for as long as they are open
export function useEditorStatus(kind: EditorKind) {
    const verdict = ref<EditorStatusVerdict>('unknown')
    const reason = ref('')
    const checking = ref(false)

    // the latest check owns the state: an answer that comes after a newer check is dropped
    let latest = 0

    async function check(): Promise<void> {
        const current = ++latest
        checking.value = true
        const outcome = await getEditorStatus(kind).then(
            () => ({verdict: 'ready' as const, reason: ''}),
            (err: any) => ({verdict: 'failed' as const, reason: apiErrorMessage(err)}),
        )
        if (current === latest) {
            verdict.value = outcome.verdict
            reason.value = outcome.reason
            checking.value = false
        }
    }

    return {verdict, reason, checking, check}
}
