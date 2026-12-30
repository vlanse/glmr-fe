export class UpdateInfo {
    version: string = ""
    releaseNotes: string = ""
    error: string = ""
}

export class VersionInfo {
    currentVersion: string = ""
    update: UpdateInfo = new UpdateInfo()
}
