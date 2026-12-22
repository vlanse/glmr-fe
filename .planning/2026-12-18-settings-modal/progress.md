# Progress Log

Use this file as the chronological record of work performed, files changed, validation results, and errors.

## Session: 2026-12-22

### Phase 19: Follow-up — vue-tsc of the repo brought up to date

- **Status:** complete
- **Started:** 2026-12-22 22:25
- Actions taken:
  - `npm view`: the latest vue-tsc is 3.4.4, not 6.0.3 (that is the TypeScript version its `--version` prints). Peer range `typescript >=5.0.0`, so TypeScript stays 5.9.3.
  - `npm install -D vue-tsc@latest`: package.json and the vue-tsc tree of the lockfile changed, nothing else.
  - `vue-tsc -b` clean; a temporary probe `src/__probe.vue` with `<UButton @click="flag = true"/>` made it report TS2322, which is what `npm run build` needed to catch; the probe was removed and the check is clean again.
  - `vite build` (temp outDir) passes.
- Files created/modified:
  - `package.json`, `package-lock.json`

## Session: 2026-12-22 (TS2322 on the inline handlers of UButton)

### Phase 18: Follow-up — TS2322 on the inline handlers of UButton (reported from the IDE)

- **Status:** complete
- **Started:** 2026-12-22 22:00
- Actions taken:
  - Reproduced the error of the IDE with `npx -y vue-tsc@latest -b` (vue-tsc 3.4.4; the 6.0.3 its `--version` prints is the TypeScript version): `App.vue:86` and the same `@click="attrsOpen = !attrsOpen"` in `SettingsProject.vue`; the repo's vue-tsc 3.1.5 reports nothing for either.
  - `openSettings()` in `App.vue`, `toggleAttrs()` in `SettingsProject.vue`; both typechecks clean afterwards.
  - `vite build`; stub checks: new step12 3/3 (the gear opens the modal, the attributes toggle twice), 12/12, 9/9, 26/26, 5/5. Real config untouched.
- Files created/modified:
  - `src/App.vue`, `src/components/settings/SettingsProject.vue`

## Session: 2026-12-22 (redundant comments out)

### Phase 17: Follow-up — redundant comments out

- **Status:** complete
- **Started:** 2026-12-22 21:50
- Actions taken:
  - Plan agreed in plan mode (what goes, what stays, two renames).
  - Removed the comments that restate the markup, a name or a file header, and five copies of the note on the `changed` event (one line stays at `clearErrors`). The rest cut to one line each.
  - Renames: `loaded` -> `loadedSnapshot`, `onError` -> `showFirstError`.
  - `vue-tsc -b`, `vite build`, stub checks 12/12, 9/9, 26/26, 5/5; real config untouched.
- Files created/modified:
  - `src/components/settings/*.vue`, `src/components/DragHandle.vue`, `src/composables/useSettingsForm.ts`, `src/api/*.ts`, `src/domain/settings.ts`, `src/model/{settings,mr,version}.ts`, `src/views/GroupsView.vue`, `src/assets/main.css`

## Session: 2026-12-22 (a domain layer for the rules and an api layer for the backend)

### Phase 16: Follow-up — a domain layer for the rules and an api layer for the backend

- **Status:** complete
- **Started:** 2026-12-22 21:40
- Actions taken:
  - Plan agreed in plan mode: `domain/` for the rules, `api/` for every backend call (the existing ones included), the wire format of the settings belongs to the api layer.
  - New `src/domain/settings.ts` (validation, field names, reserved attributes, `isUrl`, `tokensPageUrl`); `src/model/settings.ts` is down to the classes; `src/model/settingsValidation.ts` removed.
  - New `src/api/`: `client.ts`, `settings.ts`, `mr.ts`, `version.ts`, `editor.ts`. `App.vue`, `GroupsView.vue`, `MergeRequests.vue` and the composable call it; no axios and no address outside of `src/api/`.
  - `src/model/version.ts` (`VersionInfo`, `UpdateInfo`), `MrFilter` in `src/model/mr.ts`.
  - `vue-tsc -b` (one round: unused imports) and `vite build`; stub checks 12/12, 9/9, 26/26, and a new step11 5/5 (the main page asks for the version and the merge requests through the api layer, no exception or console error, a failed reload and a failed save show the message of the gateway). Real config untouched.
- Files created/modified:
  - `src/api/*.ts`, `src/domain/settings.ts`, `src/model/{settings,mr,version}.ts`, `src/composables/useSettingsForm.ts`, `src/App.vue`, `src/views/GroupsView.vue`, `src/components/MergeRequests.vue`, `src/components/settings/{SettingsForm,SettingsGitlabSection,SettingsJiraSection,SettingsEditorSection}.vue`, `AGENTS.md`

## Session: 2026-12-22 (the settings modal split into small components)

### Phase 15: Follow-up — the settings modal split into small components

- **Status:** complete
- **Started:** 2026-12-22 21:05
- Actions taken:
  - Plan agreed in plan mode (structure, data flow, no Pinia, no renames of the existing files).
  - `model/settings.ts`: `isUrl`, `tokensPageUrl`. New `model/settingsValidation.ts` and `composables/useSettingsForm.ts`.
  - New `SettingsForm.vue`, `SettingsGitlabSection.vue`, `SettingsIntegrationsTab.vue`, `SettingsJiraSection.vue`, `SettingsEditorSection.vue`; `SettingsModal.vue` rewritten around them (390 -> 95 lines).
  - `vite build` (temp outDir) regenerated `components.d.ts`, `vue-tsc -b` clean at once; stub checks 12/12, 9/9, 26/26; screenshots of the GitLab and Integrations tabs unchanged; real config untouched.
- Files created/modified:
  - `src/model/settings.ts`, `src/model/settingsValidation.ts`, `src/composables/useSettingsForm.ts`, `src/components/settings/*.vue`, `components.d.ts`, `AGENTS.md`

## Session: 2026-12-22 (the settings components in `components/settings`)

### Phase 14: Follow-up — the settings components in `components/settings`

- **Status:** complete
- **Started:** 2026-12-22 20:55
- Actions taken:
  - `git mv` of `SettingsModal.vue`, `SettingsGroups.vue`, `SettingsProjectList.vue`, `SettingsProject.vue`, `SettingsProjectLinks.vue` into `src/components/settings/` (the user had staged everything, so the index follows the move).
  - Imports fixed: `./components/settings/SettingsModal.vue` in `App.vue`, `../../model/settings.ts` in the five components. In the plan I had said only the App.vue import would change: the model imports are relative to the parent folder and had to change too.
  - `components.d.ts` regenerated by `vite build` (temp outDir), `vue-tsc -b` clean, stub checks 12/12, 9/9, 26/26; real config untouched. `AGENTS.md` paths updated.
- Files created/modified:
  - `src/components/settings/*.vue` (moved), `src/App.vue`, `components.d.ts`, `AGENTS.md`

## Session: 2026-12-20

### Phase 13: Follow-up — the gear button on the right of the header

- **Status:** complete
- **Started:** 2026-12-20 20:15
- Actions taken:
  - `App.vue`: the settings button now stands between the color mode button and the version badge.
  - `vue-tsc -b`, `vite build`; stub check: settings 1333..1365, badge 1373..1432 on a 1440 wide page; the modal opens from the new place; real config untouched.
- Files created/modified:
  - `src/App.vue`

### Phase 12: Follow-up — the link to the tokens page

- **Status:** complete
- **Started:** 2026-12-20 20:10
- Actions taken:
  - `tokensUrl` in `SettingsModal.vue`: `/-/user_settings/personal_access_tokens` instead of `/-/profile/personal_access_tokens` (the user's correction).
  - `vue-tsc -b`, `vite build`, stub check 26/26 (the link is `https://gitlab.example.com/-/user_settings/personal_access_tokens`); real config untouched.
- Files created/modified:
  - `src/components/SettingsModal.vue`

### Phase 11: Follow-up — explanations in the Integrations sections

- **Status:** complete
- **Started:** 2026-12-20 20:05
- Actions taken:
  - Editor section: a description under the heading ("used to open the code of the corresponding project from its merge requests; a project needs its local path").
  - Project links: the paragraph starts with "The links are available on the merge requests of the corresponding projects", the template explanation follows.
  - `vue-tsc -b`, `vite build`, stub check 26/26; screenshots of the top and the bottom of the tab checked; real config untouched.
- Files created/modified:
  - `src/components/SettingsModal.vue`, `src/components/SettingsProjectLinks.vue`

### Phase 10: Follow-up — Integrations tab, name in the group header, required fields, copy and token link

- **Status:** complete
- **Started:** 2026-12-20 18:50
- Actions taken:
  - `SettingsModal.vue`: three tabs (GitLab, Projects, Integrations; a tab owns several error prefixes now), the Integrations tab holds the JIRA, Editor and Project links sections, the config path with a copy button in the `#description` slot, the link to the tokens page in the help of the token field, `items-stretch` on the tabs root (the panel was shifted 12 px to the right by `items-center` and its negative margin).
  - `SettingsGroups.vue`: the header line is grip, chevron, the name input, the project count, the delete button; the "Group name" row is gone.
  - `SettingsProjectList.vue` / `SettingsProject.vue`: no drag and drop for projects, titles with `*` for the required fields and a wrapping tooltip on "Local path", columns name 1fr / local path 2fr, "attributes (n)".
  - Icons: `info-circle-linear`, `arrow-right-up-linear` added.
  - Checks through the in-browser stub: 26/26 (tabs and sections, link visible only for a valid URL, copy button puts the path into the clipboard, header line, titles aligned and marked, tooltip text, panel flush with the tab list, keyboard and native drag of a group, saved order), regression 12/12 and 9/9. Real config untouched.
- Files created/modified:
  - `src/components/SettingsModal.vue`, `SettingsGroups.vue`, `SettingsProjectList.vue`, `SettingsProject.vue`, `src/assets/main.css`, `plugins/icons-subset.ts`, `AGENTS.md`

### Phase 9: Follow-up — projects editor: drag handles, headers, alignment

- **Status:** complete
- **Started:** 2026-12-20 14:20
- Actions taken:
  - Asked the user: drag and drop -> `@formkit/drag-and-drop`; directory picker -> not now (needs a backend endpoint).
  - `npm install @formkit/drag-and-drop` (one dependency, no transitive ones).
  - `SettingsGroups.vue` rewritten: group blocks with a header (drag handle, name and count as the toggle, delete far right), open state by uid, the groups list is a drag and drop list; "Group name" label on the line of its input; projects indented with a line on the left.
  - New `SettingsProjectList.vue` (line of the field names, drag and drop list of projects, add project) and `SettingsProject.vue` (one line: handle, name, GitLab ID without steppers, local path, attrs, delete far right; attributes under the name).
  - New `DragHandle.vue` (grip icon, `data-drag-handle`, Alt+Arrow Up / Down moves the row); `project-line` grid utility in `main.css` so that the field names share the columns with the rows.
  - Icons: `grip-vertical-linear` added, the arrow icons and the InputNumber steppers' icons removed.
  - Checks through the in-browser stub: layout and drag and drop 20/20 (native drags of a project and of a group through CDP, keyboard reordering, saved order), regression 12/12 and 9/9. Real config untouched.
- Files created/modified:
  - `package.json`, `package-lock.json`, `AGENTS.md`, `src/assets/main.css`, `plugins/icons-subset.ts`, `components.d.ts`
  - `src/components/SettingsGroups.vue` (rewritten), `src/components/SettingsProjectList.vue`, `src/components/SettingsProject.vue`, `src/components/DragHandle.vue` (created)

### Phase 8: Follow-up — tabs stay put, only the panel scrolls

- **Status:** complete
- **Started:** 2026-12-20 12:10
- Actions taken:
  - Modal body: `flex flex-col overflow-hidden`; `UForm` and the tabs root: `flex flex-col flex-1 min-h-0`; tab list `shrink-0`; every tab panel `flex-1 min-h-0 overflow-y-auto` with a negative right margin and the same padding inside (scrollbar on the modal edge).
  - `onError` scrolls the field of the first error into the middle of the panel 250 ms after the jump (the groups unfold for 200 ms); `scrollIntoPanel` scrolls the panel only, not the page behind the modal.
  - `vite build` (temp outDir) and `vue-tsc -b` clean; stub-based checks: long config 9/9 (tabs and footer keep their position while the panel scrolls, short tab does not scroll, error field in view), regression 12/12; real config mtime unchanged.
- Files created/modified:
  - `src/components/SettingsModal.vue` (modified)

### Phase 7: Follow-up — "Projects" tab right after GitLab

- **Status:** complete
- **Started:** 2026-12-20 12:04
- Actions taken:
  - Renamed the tab label to "Projects" and moved the entry to the second place; the tab `value`, slot name and field prefixes stay `groups` (the config key).
  - Moved the JIRA check after the groups check in `validate()`: errors now come in tab order, the leftmost tab with an error opens.
  - `vite build` (temp outDir) and `vue-tsc -b` clean; stub-based browser check 12/12 (tab order, Projects tab content, badges `Projects2` / `JIRA1`, leftmost error tab, save payload), real config mtime unchanged.
- Files created/modified:
  - `src/components/SettingsModal.vue` (modified)

### Phase 6: Follow-up — starred projects switch on the GitLab tab

- **Status:** complete
- **Started:** 2026-12-20 11:50
- Actions taken:
  - Moved the `showStarred` switch under Bots on the GitLab tab, removed the General tab and its `TABS` entry.
  - `vite build` (temp outDir) and `vue-tsc -b` clean.
  - INCIDENT: the first browser check of this change ran against the user's real backend on 8082 (started from GoLand on 2026-12-18; my scratch backend failed to bind 10002 and exited unnoticed). The check clicked the switch and Save: the real `glmr-config.yaml` got one appended line `show_starred: true` (the original has that key commented out). Reverted at 12:01:49 by removing exactly that line in place (same inode); `GetSettings` shows `showStarred: false` again, everything else in the file was untouched by the patcher.
  - Harness fixed: API calls are now answered inside the browser (`stub.mjs`, CDP `Fetch`); the old scripts that could reach a real backend are deleted. Re-run: 9/9, real config mtime unchanged.
- Files created/modified:
  - `src/components/SettingsModal.vue` (modified)

## Session: 2026-12-18

### Phase 1: Requirements & Discovery

- **Status:** complete
- **Started:** 2026-12-18 (plan mode)
- Actions taken:
  - Read the backend settings API (proto, service, gateway converter, swagger) and the FE layout (`App.vue`, `GroupsView.vue`, components, Nuxt UI 4.2.1 sources).
  - Confirmed protojson emits int64 as strings and camelCase names.
- Files created/modified:
  - none

### Phase 2: Planning & Structure

- **Status:** complete
- Actions taken:
  - Plan discussed in plan mode; user chose `i-solar:settings-linear` and horizontal `UTabs`.
- Files created/modified:
  - none

### Phase 3: Implementation

- **Status:** complete
- **Started:** 2026-12-18 21:35
- Actions taken:
  - Added icons (solar: add-circle, arrow-down/up, settings, trash-bin-trash; lucide: x, minus, plus).
  - Wrote the form model with converters, the modal, the groups and project links editors, the trigger in the header.
  - Found: Nuxt UI 4.2.1 gives Modal no z-index -> set `z-50` on overlay and content (the header is `z-20`).
- Files created/modified:
  - `plugins/icons-subset.ts` (modified)
  - `src/model/settings.ts` (created)
  - `src/components/SettingsModal.vue` (created)
  - `src/components/SettingsGroups.vue` (created)
  - `src/components/SettingsProjectLinks.vue` (created)
  - `src/App.vue` (modified)
  - `components.d.ts` (regenerated by `vite build`)
  - `AGENTS.md` (settings layout + z-index note)

### Phase 4: Testing & Verification

- **Status:** complete
- Actions taken:
  - Built the backend from `../glmr` into a temp dir, ran it with cwd = scratch dir holding a sample config (no real token).
  - API round trip with curl/python: GetSettings shape, UpdateSettings with numeric ids.
  - Browser E2E in headless Chromium over CDP (`vite dev`, then again against `vite preview` of the production build): 26 + 10 checks.
  - Fixed what the E2E found: tab slot naming, input widths, tab content padding, badge variant on the active tab.
- Files created/modified:
  - `src/components/SettingsModal.vue`, `SettingsGroups.vue`, `SettingsProjectLinks.vue` (fixes from the E2E)

### Phase 5: Delivery

- **Status:** complete
- Actions taken:
  - Final `vite build` (temp outDir) and `vue-tsc -b` clean; all helper processes stopped; temp build / profile / backend binary removed.
- Files created/modified:
  - none

## Test Results

Record each validation command or scenario, its expected result, and the observed outcome.

| Test | Input | Expected | Actual | Status |
|------|-------|----------|--------|--------|
| `npx vite build --outDir <tmp>` | full app | builds, no `icons-subset: not found` warning | ok, no warning | PASS |
| `npx vue-tsc -b` | full app | no type errors | 2 errors -> fixed -> exit 0 | PASS |
| `POST /settings/v1/GetSettings` | `{}` | camelCase, `id` as string, token `********`, `configPath` | as expected | PASS |
| `POST /settings/v1/UpdateSettings` round trip | GET body, numeric ids | 200, comments / unknown key survive | yes | PASS |
| E2E: header | app page | gear button without text right after refresh | x=120 next to refresh | PASS |
| E2E: open modal | click gear | GitLab tab, fields filled, `z-index: 50`, header covered | yes | PASS |
| E2E: dirty state | edit + Esc | stays open, hint toast, reset enabled | yes | PASS |
| E2E: reset | click reset | loaded values back, reset disabled | yes | PASS |
| E2E: validation | empty URL, empty project | inline errors, badges `GitLab1` / `Groups2`, jump to the tab of the first error, collapsed group expanded | yes | PASS |
| E2E: save | switch, JIRA url, group order, new attribute | toast "Settings saved", modal closes | yes | PASS |
| E2E: yaml after save | scratch config | only the edited lines differ, token untouched | yes | PASS |
| E2E: reopen | open again | saved values shown | yes | PASS |
| E2E: clean Esc | Esc | closes | yes | PASS |
| E2E: Enter in input | Enter | nothing saved | yes | PASS |
| E2E: cancel | edit + cancel | edit discarded | yes | PASS |
| E2E: bots | type + Enter, delete | tag added / removed, `bots: [danger-bot, new-bot]` in yaml | yes | PASS |
| E2E: new group / project / attr / link | add + save | written to yaml, `id` as number | yes | PASS |
| E2E: duplicates | same id, same group name, attr `id` | errors reported, not saved | yes | PASS |
| E2E: backend down | backend stopped | "failed to load settings" + retry, save disabled | yes | PASS |
| E2E: external requests | all tabs visited | nothing fetched outside localhost | `[]` | PASS |
| Visual | dark and light theme | readable layout, no overlap | screenshots checked | PASS |
| 2026-12-20: tabs after the follow-up | open modal | `GitLab, JIRA, Editor, Project links, Groups` | yes | PASS |
| 2026-12-20: switch | GitLab panel | after Bots, on, toggles off, saved as `showStarred: false` via the stub | yes (9/9) | PASS |
| 2026-12-20: isolation | stub run | real `../glmr/glmr-config.yaml` mtime unchanged | unchanged | PASS |
| 2026-12-20: tab order after Phase 7 | open modal | `GitLab, Projects, JIRA, Editor, Project links`; Projects shows the groups editor | yes (12/12) | PASS |
| 2026-12-20: leftmost error | empty project + broken JIRA url, save | badges `Projects2`, `JIRA1`; Projects opens | yes | PASS |
| 2026-12-20: sticky tabs | 14 groups, panel scrolled to the bottom | body `overflow: hidden`, tab list top 240 -> 240, footer 701 -> 701, only the panel scrolls (4625 > 388) | yes (9/9) | PASS |
| 2026-12-20: error field in view | error in the last group, save from GitLab | Projects opens, the field is scrolled into the panel (top 492 inside 288..676) | yes | PASS |
| 2026-12-20: projects editor layout | stub config, Projects tab | handle / delete on the headers, no arrows, names of the fields at the x of their inputs (377 / 615 / 751), no steppers, Group name on the line of its input, projects indented 16px with a 1px line | yes (20/20) | PASS |
| 2026-12-20: drag and drop | native drag of a project and of a group via CDP, Alt+Arrow | both drop into the new place, the keyboard moves a project, the save sends the dragged order | yes | PASS |
| 2026-12-20: bundle | `vite build` | JS 255 kB gzip (was 243 kB) with the drag and drop library | ok | PASS |
| 2026-12-20: tabs after Phase 10 | open modal | `GitLab, Projects, Integrations`; Integrations shows JIRA, Editor, Project links | yes (26/26) | PASS |
| 2026-12-20: tokens link | empty / valid / invalid GitLab URL | hidden / `https://gitlab.example.com/-/profile/personal_access_tokens` / hidden | yes | PASS |
| 2026-12-20: copy button | click, read the clipboard | the config path | yes | PASS |
| 2026-12-22: api layer | full app through the stub | `/version/v1/GetVersion` and `/mr/v1/GetMergeRequests` requested, version v0.0.24 shown, no exception and no console error | yes (5/5) | PASS |
| 2026-12-22: gateway errors | stub fails a path | reload toast and save toast carry the message of the gateway, the modal stays open | yes | PASS |
| 2026-12-22: newest vue-tsc | `npx -y vue-tsc@latest -b` (vue-tsc 3.4.4) | two TS2322 before the fix, none after | as expected | PASS |
| 2026-12-22: vue-tsc 3.4.4 of the repo + TypeScript 5.9.3 | `vue-tsc -b`, then with a probe `<UButton @click="flag = true"/>` | clean; the probe reports TS2322 | as expected | PASS |
| 2026-12-22: handlers | click the gear, toggle the attributes twice | modal opens; attributes show and hide | yes (3/3) | PASS |
| 2026-12-22: layers | imports | api -> model, domain -> model (type only), composables -> api + model; no axios outside `src/api/` | yes | PASS |
| 2026-12-20: projects editor after Phase 10 | Projects tab | name edited in the header line, titles at the x of their inputs with `*` on the required ones, tooltip text, name 154 px vs local path 309 px, handles on the groups only | yes | PASS |

## Error Log

Record errors promptly, including the attempt number and resolution. Change the approach before retrying a failed action.

| Timestamp | Error | Attempt | Resolution |
|-----------|-------|---------|------------|
| 21:50 | TS2345 in SettingsGroups.vue: `ConfigGroup \| undefined` from indexed access | 1 | swap neighbours with a guard (noUncheckedIndexedAccess is on) |
| 21:50 | TS2532 in SettingsModal.vue: `TABS[0]` possibly undefined | 1 | `TABS` as const |
| 21:53 | E2E: tab content not rendered | 1 | `UTabs` uses `item.slot` for the content slot: added `slot: value` |
| 21:57 | E2E: inputs ~170px wide | 1 | `class="w-full"` on `UInput` / `UInputTags` |
| 22:00 | E2E script: `.click()` did not switch tabs | 1 | Reka `TabsTrigger` listens to mousedown: dispatch `mousedown` |
| 2026-12-20 19:20 | E2E: clipboard read failed ("Document is not focused") | 1 | focus emulation in the harness |
| 2026-12-22 21:55 | TS6133 in `api/settings.ts`: three classes imported and not used | 1 | the imports go |
| 2026-12-22 22:00 | TS2322 from the IDE, not from `vue-tsc -b` of the repo | 1 | inline assignment as a handler returns boolean; vue-tsc of the repo was 3.1.5, the IDE is ahead. Named functions; vue-tsc of the repo is 3.4.4 now |
| 2026-12-22 22:20 | "vue-tsc 6.0.3" quoted in notes and to the user | 1 | `vue-tsc --version` prints the TypeScript version; vue-tsc is 3.4.4. Notes corrected |
| 2026-12-22 22:05 | E2E step11: a failed save showed "Network Error" | 1 | the stub answered the preflight of a failing path with 400: the preflight gets its 204 first |
| 2026-12-20 19:25 | Tooltip of "Local path" truncated in the screenshot | 1 | UTooltip overrides for a wrapping text |
| 2026-12-20 14:40 | E2E: drag did not start / did not reorder | 2 | scroll both elements into the panel and keep the drag points away from its edges |
| 2026-12-20 14:40 | TS2322 on `v-model="projects[index]"` | 1 | `:model-value="project"` |
| 2026-12-20 12:00 | E2E saved into the user's real config: scratch backend did not start (10002 busy), `lsof -ti tcp:8082 tcp:5173` is not a valid port check | 1 | reverted the appended line in place; harness now uses an in-browser API stub; before any run that saves, `GetSettings.configPath` must be a scratch path |

## 5-Question Reboot Check

Use this table when resuming to confirm the current phase, destination, goal, findings, and completed work.

| Question | Answer |
|----------|--------|
| Where am I? | Phase 19 (complete) |
| Where am I going? | Done; release (`npm version`, `npm run build`) is up to the user |
| What's the goal? | Settings modal editing `glmr-config.yaml` via `settings/v1` API, opened from a solar icon next to refresh |
| What have I learned? | See findings.md: never test against port 8082, it is the user's real backend |
| What have I done? | See above |

---

*Update this file after completing a phase, running validation, or encountering an error.*
