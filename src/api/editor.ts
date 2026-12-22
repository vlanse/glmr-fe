import {api} from './client.ts'

export async function openProject(projectId: number): Promise<void> {
    await api.post('/editor/v1/OpenProject', {projectId})
}
