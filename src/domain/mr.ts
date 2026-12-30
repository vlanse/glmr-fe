import {Issue} from '../model/mr.ts'

export interface TitlePart {
    text: string
    // absent for a piece of the title itself
    issueUrl?: string
}

// the backend picks the issues out of the title as [KEY], so every key is there to be linked
export function splitTitle(title: string, issues: Issue[] = []): TitlePart[] {
    const issueUrls = new Map(issues.map(({key, url}) => [key, url]))
    if (issueUrls.size === 0) {
        return [{text: title}]
    }

    const keys = [...issueUrls.keys()].map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    const keyInTitle = new RegExp(`\\[(${keys.join('|')})]`, 'g')

    const parts: TitlePart[] = []
    title.split(keyInTitle).forEach((part, index) => {
        if (part === '') {
            return
        }
        // split with a capturing group alternates plain text and matches
        const isKey = index % 2 === 1
        parts.push(isKey ? {text: `[${part}]`, issueUrl: issueUrls.get(part)} : {text: part})
    })
    return parts
}
