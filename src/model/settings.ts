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

export class ConfigEditor {
    cmd: string = ""
}

export class Config {
    gitlab: ConfigGitlab = new ConfigGitlab()
    jira: ConfigJira = new ConfigJira()
    editor: ConfigEditor = new ConfigEditor()
    showStarred: boolean = false
    groups: ConfigGroup[] = []
    projectLinks: ConfigProjectLink[] = []
    configPath: string = ""
}
