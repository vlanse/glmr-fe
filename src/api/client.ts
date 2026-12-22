import axios from 'axios'

export const api = axios.create({baseURL: 'http://localhost:8082'})

export function apiErrorMessage(err: any): string {
    return err.response?.data?.message ?? err.message
}
