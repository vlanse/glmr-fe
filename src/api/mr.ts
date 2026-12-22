import {api} from './client.ts'
import type {Group, MrFilter} from '../model/mr.ts'

export async function getMergeRequests(filter: MrFilter): Promise<Group[]> {
    const resp = await api.post('/mr/v1/GetMergeRequests', {filter})
    return resp.data.groups
}
