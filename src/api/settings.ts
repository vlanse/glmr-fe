import {api} from './client.ts'
import {editorKindFromApi, editorKindToApi} from './editor.ts'
import {
    Config,
    ConfigEditor,
    ConfigGroup,
    ConfigProject,
    ConfigProjectAttr,
    ConfigProjectLink,
} from '../model/settings.ts'

interface ApiConfig {
    gitlab?: ApiGitlab
    jira?: { url?: string }
    editors?: ApiEditor[]
    showStarred?: boolean
    groups?: ApiGroup[]
    projectLinks?: ApiProjectLink[]
    configPath?: string // filled on read, ignored on write
}

interface ApiEditor {
    // an EDITOR_KIND_* name
    kind?: string
    enabled?: boolean
    param?: Record<string, string>
}

interface ApiGitlab {
    url?: string
    // Masked on read; empty or masked on write keeps the current token
    token?: string
    bots?: string[]
}

interface ApiGroup {
    name?: string
    projects?: ApiProject[]
}

interface ApiProject {
    name?: string
    id?: string | number
    path?: string
    // Arbitrary attributes for project link templates
    attrs?: Record<string, string>
}

interface ApiProjectLink {
    displayName?: string
    template?: string
}

export async function getSettings(): Promise<Config> {
    const resp = await api.post('/settings/v1/GetSettings', {})
    return configFromApi(resp.data as ApiConfig)
}

export async function updateSettings(config: Config): Promise<void> {
    await api.post('/settings/v1/UpdateSettings', configToApi(config))
}

function configFromApi(data: ApiConfig): Config {
    const config = new Config()
    config.gitlab.url = data.gitlab?.url ?? ""
    config.gitlab.token = data.gitlab?.token ?? ""
    config.gitlab.bots = [...(data.gitlab?.bots ?? [])]
    config.jira.url = data.jira?.url ?? ""
    config.editors = (data.editors ?? []).map((apiEditor) => {
        const editor = new ConfigEditor()
        editor.kind = editorKindFromApi(apiEditor.kind)
        editor.enabled = apiEditor.enabled ?? false
        editor.param = {...(apiEditor.param ?? {})}
        return editor
    })
    config.showStarred = data.showStarred ?? false
    config.configPath = data.configPath ?? ""

    config.groups = (data.groups ?? []).map((apiGroup) => {
        const group = new ConfigGroup()
        group.name = apiGroup.name ?? ""
        group.projects = (apiGroup.projects ?? []).map((apiProject) => {
            const project = new ConfigProject()
            project.name = apiProject.name ?? ""
            project.id = projectIdFromApi(apiProject.id)
            project.path = apiProject.path ?? ""
            project.attrs = Object.entries(apiProject.attrs ?? {}).map(([key, value]) => {
                const attr = new ConfigProjectAttr()
                attr.key = key
                attr.value = value
                return attr
            })
            return project
        })
        return group
    })

    config.projectLinks = (data.projectLinks ?? []).map((apiLink) => {
        const link = new ConfigProjectLink()
        link.displayName = apiLink.displayName ?? ""
        link.template = apiLink.template ?? ""
        return link
    })

    return config
}

function configToApi(config: Config): ApiConfig {
    return {
        gitlab: {
            url: config.gitlab.url.trim(),
            token: config.gitlab.token.trim(),
            bots: config.gitlab.bots.map((bot) => bot.trim()).filter((bot) => bot !== ""),
        },
        jira: {url: config.jira.url.trim()},
        editors: config.editors.map((editor) => ({
            kind: editor.kind === null ? 'EDITOR_KIND_UNSPECIFIED' : editorKindToApi(editor.kind),
            enabled: editor.enabled,
            param: editorParamToApi(editor),
        })),
        showStarred: config.showStarred,
        groups: config.groups.map((group) => ({
            name: group.name.trim(),
            projects: group.projects.map((project) => ({
                name: project.name.trim(),
                id: project.id ?? 0,
                path: project.path.trim(),
                attrs: Object.fromEntries(
                    project.attrs
                        .filter((attr) => attr.key.trim() !== "")
                        .map((attr) => [attr.key.trim(), attr.value])
                ),
            })),
        })),
        projectLinks: config.projectLinks.map((link) => ({
            displayName: link.displayName.trim(),
            template: link.template.trim(),
        })),
    }
}

// the request carries `param` as a whole: a key it lacks is removed from the config file,
// so the keys no kind reads are sent back too, while a parameter the form emptied leaves it
function editorParamToApi(editor: ConfigEditor): Record<string, string> {
    const param = {...editor.param}
    for (const key of ['cmd', 'checkout']) {
        const value = (param[key] ?? '').trim()
        if (value === '') {
            delete param[key]
        } else {
            param[key] = value
        }
    }
    return param
}

function projectIdFromApi(value: unknown): number | null {
    const id = Number(value)
    return Number.isSafeInteger(id) && id > 0 ? id : null
}
