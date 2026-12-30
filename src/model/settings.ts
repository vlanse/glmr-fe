let lastUid = 0

export class ConfigProjectAttr {
    uid: number = ++lastUid
    key: string = ""
    value: string = ""
}

export class ConfigProject {
    uid: number = ++lastUid
    name: string = ""
    id: number | null = null
    path: string = ""
    attrs: ConfigProjectAttr[] = []
}

export class ConfigGroup {
    uid: number = ++lastUid
    name: string = ""
    projects: ConfigProject[] = []
}

export class ConfigProjectLink {
    uid: number = ++lastUid
    displayName: string = ""
    template: string = ""
}

export class ConfigGitlab {
    url: string = ""
    token: string = ""
    bots: string[] = []
}

export class ConfigJira {
    url: string = ""
}

// the kinds of editor integration, named as in the config file
export type EditorKind = 'basic' | 'jetbrains-bridge'

export class ConfigEditor {
    uid: number = ++lastUid
    // null: a kind the backend does not know
    kind: EditorKind | null
    enabled: boolean = false
    param: Record<string, string> = {}

    constructor(kind: EditorKind | null = null) {
        this.kind = kind
    }
}

export class Config {
    gitlab: ConfigGitlab = new ConfigGitlab()
    jira: ConfigJira = new ConfigJira()
    editors: ConfigEditor[] = []
    showStarred: boolean = false
    groups: ConfigGroup[] = []
    projectLinks: ConfigProjectLink[] = []
    configPath: string = ""
}
