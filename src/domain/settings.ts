import type {Config} from '../model/settings.ts'

export const RESERVED_PROJECT_ATTRS = ["id", "name", "path"]

export function isUrl(value: string): boolean {
    return /^https?:\/\/\S+$/i.test(value.trim())
}

export function tokensPageUrl(gitlabUrl: string): string {
    const url = gitlabUrl.trim().replace(/\/+$/, "")
    return isUrl(url) ? `${url}/-/user_settings/personal_access_tokens` : ""
}

// keys of the errors of validateSettings, and the names of the matching UFormFields
export const SETTINGS_FIELD = {
    gitlabUrl: 'gitlab.url',
    gitlabToken: 'gitlab.token',
    gitlabBots: 'gitlab.bots',
    showStarred: 'showStarred',
    jiraUrl: 'jira.url',
    editorCmd: 'editor.cmd',
} as const

export interface SettingsError {
    name: string
    message: string
}

// in the order of the tabs: the first error has to be on the leftmost one
export function validateSettings(config: Config): SettingsError[] {
    const errors: SettingsError[] = []
    const add = (name: string, message: string) => errors.push({name, message})

    if (config.gitlab.url.trim() === "") {
        add(SETTINGS_FIELD.gitlabUrl, "URL is required")
    } else if (!isUrl(config.gitlab.url)) {
        add(SETTINGS_FIELD.gitlabUrl, "Must be an http(s) URL")
    }

    // a project is found by its id, so ids must be unique in the whole config
    const projectIds = new Map<number, string>()

    config.groups.forEach((group, groupIndex) => {
        const groupPath = `groups.${groupIndex}`
        const groupName = group.name.trim()
        if (groupName === "") {
            add(`${groupPath}.name`, "Name is required")
        } else if (config.groups.some((other) => other !== group && other.name.trim() === groupName)) {
            add(`${groupPath}.name`, "Group names must be unique")
        }

        group.projects.forEach((project, projectIndex) => {
            const projectPath = `${groupPath}.projects.${projectIndex}`
            const projectName = project.name.trim()

            if (projectName === "") {
                add(`${projectPath}.name`, "Name is required")
            }
            if (project.id === null) {
                add(`${projectPath}.id`, "ID is required")
            } else if (!Number.isSafeInteger(project.id) || project.id <= 0) {
                add(`${projectPath}.id`, "Must be a positive integer")
            } else if (projectIds.has(project.id)) {
                add(`${projectPath}.id`, `Already used by "${projectIds.get(project.id)}"`)
            } else {
                const owner = `${projectName || "unnamed project"} (${groupName || "unnamed group"})`
                projectIds.set(project.id, owner)
            }

            const attrKeys = new Set<string>()
            project.attrs.forEach((attr, attrIndex) => {
                const key = attr.key.trim()
                if (key === "" && attr.value === "") {
                    return // an empty row is simply not saved
                }
                const attrPath = `${projectPath}.attrs.${attrIndex}.key`
                if (key === "") {
                    add(attrPath, "Name is required")
                } else if (RESERVED_PROJECT_ATTRS.includes(key)) {
                    add(attrPath, "This one is set by its own field")
                } else if (attrKeys.has(key)) {
                    add(attrPath, "Attribute names must be unique")
                } else {
                    attrKeys.add(key)
                }
            })
        })
    })

    if (config.jira.url.trim() !== "" && !isUrl(config.jira.url)) {
        add(SETTINGS_FIELD.jiraUrl, "Must be an http(s) URL")
    }

    config.projectLinks.forEach((link, index) => {
        if (link.displayName.trim() === "") {
            add(`projectLinks.${index}.displayName`, "Name is required")
        }
        if (link.template.trim() === "") {
            add(`projectLinks.${index}.template`, "Template is required")
        }
    })

    return errors
}
