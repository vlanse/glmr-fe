import {api} from './client.ts'
import type {VersionInfo} from '../model/version.ts'

export async function getVersion(): Promise<VersionInfo> {
    const resp = await api.post('/version/v1/GetVersion', {})
    return resp.data
}
