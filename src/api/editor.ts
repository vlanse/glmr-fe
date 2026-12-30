import {api} from './client.ts'
import type {EditorKind} from '../model/settings.ts'

const API_KIND: Record<EditorKind, string> = {
    basic: 'EDITOR_KIND_BASIC',
    'jetbrains-bridge': 'EDITOR_KIND_JETBRAINS_BRIDGE',
}

// the API sends the enum of editor.proto, the model carries the names of the config file
export function editorKindFromApi(kind: unknown): EditorKind | null {
    return (Object.keys(API_KIND) as EditorKind[]).find((name) => API_KIND[name] === kind) ?? null
}

export function editorKindToApi(kind: EditorKind): string {
    return API_KIND[kind]
}

// 200 only means the work is started: a refusal comes as an error carrying the reason
export async function openProject(projectId: number, iid: number): Promise<void> {
    await api.post('/editor/v1/OpenProject', {projectId, iid})
}

// no error means the integration is ready: the reason of a refusal is the error
export async function getEditorStatus(kind: EditorKind): Promise<void> {
    await api.post('/editor/v1/GetStatus', {kind: editorKindToApi(kind)})
}

// glmr serves the JetBrains plugin from this repository, the IDE takes it from there
export const pluginRepositoryUrl = `${api.defaults.baseURL}/jetbrains/plugins.xml`
