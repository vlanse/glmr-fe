import {computed, ref} from 'vue'
import {getSettings, updateSettings} from '../api/settings.ts'
import {apiErrorMessage} from '../api/client.ts'
import {normalizeEditors} from '../domain/settings.ts'
import {Config} from '../model/settings.ts'

// the state is created per call: a modal owns one instance for as long as it is open
export function useSettingsForm() {
    const config = ref<Config>(new Config())
    const loading = ref(false)
    const loadError = ref('')
    const saving = ref(false)

    let loadedSnapshot = ''

    const dirty = computed(() => JSON.stringify(config.value) !== loadedSnapshot)

    async function load() {
        loading.value = true
        loadError.value = ''
        try {
            const loaded = await getSettings()
            normalizeEditors(loaded.editors)
            config.value = loaded
            loadedSnapshot = JSON.stringify(config.value)
        } catch (err: any) {
            loadError.value = apiErrorMessage(err)
        } finally {
            loading.value = false
        }
    }

    function reset() {
        config.value = JSON.parse(loadedSnapshot) as Config
    }

    // false when the backend refused: the user is told either way
    async function save(): Promise<boolean> {
        saving.value = true
        try {
            await updateSettings(config.value)
            useToast().add({title: 'Settings saved', color: 'success'})
            return true
        } catch (err: any) {
            useToast().add({title: 'Error saving settings', description: apiErrorMessage(err), color: 'error'})
            return false
        } finally {
            saving.value = false
        }
    }

    return {config, loading, loadError, saving, dirty, load, reset, save}
}
