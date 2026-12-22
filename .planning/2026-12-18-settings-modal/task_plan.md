# Task Plan: Settings modal (glmr-fe)

Use this file as the durable roadmap for the task. Create it before complex work and keep it current as phases change.

## Goal

A settings modal in the glmr-fe header (icon-only solar button next to "refresh") that edits the whole `glmr-config.yaml` through the backend `settings/v1` API, one tab per config section, built with Nuxt UI (`UModal`, `UForm`, `UFormField`, `UTabs`, ...).

## Next Step

Nothing left in this plan. Release is the user's call: `npm version <version>` then `npm run build`.

## Current Phase

Phase 19 (complete)

## Phases

Break the task into three to seven verifiable phases. Use only `pending`, `in_progress`, or `complete` for each status and update the value when work advances.

### Phase 1: Requirements & Discovery

- [x] Understand user intent
- [x] Identify constraints and requirements
- [x] Document findings in findings.md
- **Status:** complete

### Phase 2: Planning & Structure

- [x] Define technical approach
- [x] Create project structure if needed
- [x] Document decisions with rationale
- **Status:** complete

### Phase 3: Implementation

- [x] Add icons to `plugins/icons-subset.ts`
- [x] Create `src/model/settings.ts` (form model + converters)
- [x] Create `src/components/SettingsModal.vue`
- [x] Create `src/components/SettingsGroups.vue`
- [x] Create `src/components/SettingsProjectLinks.vue`
- [x] Wire trigger + modal in `src/App.vue`
- [x] Regenerate `components.d.ts`
- **Status:** complete

### Phase 4: Testing & Verification

- [x] `vue-tsc -b` passes with the regenerated component types
- [x] `vite build` passes without `icons-subset` warnings
- [x] Manual check against a backend started on a scratch copy of the config
- [x] Document test results in progress.md
- [x] Fix any issues found
- **Status:** complete

### Phase 5: Delivery

- [x] Review all output files
- [x] Ensure deliverables are complete
- [x] Deliver to user
- **Status:** complete

### Phase 6: Follow-up — starred projects switch on the GitLab tab

- [x] Move the switch to the GitLab tab, drop the General tab (`src/components/SettingsModal.vue`)
- [x] `vue-tsc -b` and `vite build` pass
- [x] Browser check against the in-browser API stub (9/9), real config untouched
- **Status:** complete

### Phase 7: Follow-up — "Projects" tab right after GitLab

- [x] Rename the Groups tab to Projects and move it right after GitLab (`TABS` in `SettingsModal.vue`; `value` / `prefix` stay `groups`)
- [x] `validate()` collects errors in the tab order, so the leftmost tab with an error opens on a failed save
- [x] `vue-tsc -b` and `vite build` pass
- [x] Browser check against the in-browser API stub (12/12), real config untouched
- **Status:** complete

### Phase 8: Follow-up — tabs stay put, only the panel scrolls

- [x] The modal body no longer scrolls; the panel of the active tab does (`ui.body` of the modal, classes on `UForm` / `UTabs`)
- [x] Panels reach the right edge of the modal under the body padding, so a scrollbar sits on that edge
- [x] On a failed save the field of the first error is scrolled into the middle of the panel (it used to stay out of view on long pages)
- [x] `vue-tsc -b` and `vite build` pass
- [x] Stub-based browser check with a 14-group config (9/9) and the regression suite (12/12), real config untouched
- **Status:** complete

### Phase 9: Follow-up — projects editor: drag handles, headers, alignment

- [x] Drag handles for projects and for groups (`@formkit/drag-and-drop`), the arrow buttons are gone
- [x] Delete buttons on the headers, far to the right; "Group name" on the line of its input
- [x] Projects indented inside the group; GitLab ID without steppers; field names aligned with the inputs
- [x] Directory picker postponed by the user: it needs a backend endpoint (a browser only gives the folder name)
- [x] `vue-tsc -b` and `vite build` pass
- [x] Stub-based browser checks: layout and drag and drop 20/20, regression 12/12 and 9/9, real config untouched
- **Status:** complete

### Phase 10: Follow-up — Integrations tab, name in the group header, required fields, copy and token link

- [x] JIRA, Editor and Project links merged into the Integrations tab (sections with headings); the errors of all three map to that tab
- [x] The group name is edited right in the header line of the group; the panel content is flush with the tab list (`items-stretch` fixed a 12 px shift)
- [x] Projects: no drag and drop; Project name and GitLab ID marked required; a tooltip on Local path; the name column narrower and the local path wider; the button says "attributes"
- [x] Copy button next to the config path; the link to the GitLab personal access tokens page under the token field, only for a valid URL
- [x] `vue-tsc -b` and `vite build` pass
- [x] Stub-based browser checks 26/26, regression 12/12 and 9/9, real config untouched
- **Status:** complete

### Phase 11: Follow-up — explanations in the Integrations sections

- [x] Editor: what the editor is for and that a project needs its local path for it (`SettingsModal.vue`)
- [x] Project links: that the links are available on the merge requests of the corresponding projects (`SettingsProjectLinks.vue`)
- [x] `vue-tsc -b` and `vite build` pass; stub-based check 26/26; screenshots of the tab checked
- **Status:** complete

### Phase 12: Follow-up — the link to the tokens page

- [x] `tokensUrl` points to `<gitlab url>/-/user_settings/personal_access_tokens` (the user: the `/-/profile/` path was wrong)
- [x] `vue-tsc -b` and `vite build` pass; stub check 26/26
- **Status:** complete

### Phase 13: Follow-up — the gear button on the right of the header

- [x] The settings button moved from after the refresh button to right before the version badge (`App.vue`)
- [x] `vue-tsc -b` and `vite build` pass; in the stub check the button sits 8 px before the badge and still opens the modal
- **Status:** complete

### Phase 14: Follow-up — the settings components in `components/settings`

- [x] Five settings components moved into `src/components/settings/` with `git mv` (they were staged, the index follows); `DragHandle.vue` stays at the top as a generic control
- [x] Imports: `src/App.vue` and the `../../model/settings.ts` paths inside the moved components
- [x] `components.d.ts` regenerated (same global names, new paths); `vue-tsc -b` and `vite build` pass
- [x] Stub-based checks 12/12, 9/9, 26/26; `AGENTS.md` paths updated
- **Status:** complete

### Phase 15: Follow-up — the settings modal split into small components

- [x] Logic out of the modal: state and API calls in `src/composables/useSettingsForm.ts`, rules in `src/model/settingsValidation.ts` (`validateSettings`, `SETTINGS_FIELD`), `isUrl` and `tokensPageUrl` in `src/model/settings.ts`
- [x] New components in `src/components/settings/`: `SettingsForm` (form, tabs, the way to an error), `SettingsGitlabSection`, `SettingsIntegrationsTab`, `SettingsJiraSection`, `SettingsEditorSection`; one component per config section, bound with `defineModel`
- [x] `SettingsModal` is down to the chrome and the footer (95 lines, were 390); no change in behaviour or looks
- [x] `vue-tsc -b` and `vite build` pass; `components.d.ts` regenerated; stub checks 12/12, 9/9, 26/26
- **Status:** complete

### Phase 16: Follow-up — a domain layer for the rules and an api layer for the backend

- [x] `src/domain/settings.ts`: the rules (`validateSettings`, `SETTINGS_FIELD`), plus `RESERVED_PROJECT_ATTRS`, `isUrl`, `tokensPageUrl` that came out of the model; `src/model/settings.ts` holds the classes only
- [x] `src/api/`: `client.ts` (the address once, `apiErrorMessage`), `settings.ts` (the wire format and the converters live here now), `mr.ts`, `version.ts`, `editor.ts`; all five calls of the app go through it
- [x] `src/model/version.ts` (`VersionInfo`, `UpdateInfo` out of `App.vue`), `MrFilter` in `src/model/mr.ts`
- [x] `vue-tsc -b` and `vite build` pass; stub checks 12/12, 9/9, 26/26 and 5/5 for the main page and the gateway errors
- **Status:** complete

### Phase 17: Follow-up — redundant comments out

- [x] About 85 lines of comments down to 32 one-liners in the files written in this work: only constraints of a library, contracts with the backend and decisions that would look like a mistake stay
- [x] Names instead of comments: `loadedSnapshot` in the composable, `showFirstError` in `SettingsForm`
- [x] Comments of the user that were there before (`src/icons.ts`, `src/stores/mrUpdate.ts`, `plugins/icons-subset.ts`) untouched
- [x] `vue-tsc -b` and `vite build` pass; stub checks 12/12, 9/9, 26/26, 5/5
- **Status:** complete

### Phase 18: Follow-up — TS2322 on the inline handlers of UButton (reported from the IDE)

- [x] `@click="settingsOpen = true"` in `App.vue` and the same pattern in `SettingsProject.vue` replaced with `openSettings()` and `toggleAttrs()`
- [x] Reproduced with the newest vue-tsc (3.4.4; the 6.0.3 its `--version` prints is the TypeScript version) before the fix and confirmed gone after it; the vue-tsc the repo had, 3.1.5, never saw it
- [x] `vite build` passes; stub checks 3/3 (new), 12/12, 9/9, 26/26, 5/5
- **Status:** complete

### Phase 19: Follow-up — vue-tsc of the repo brought up to date

- [x] `vue-tsc` ^3.1.0 -> ^3.4.4 (the latest); TypeScript stays 5.9.3, only the vue-tsc tree changed in the lockfile
- [x] `vue-tsc -b` clean; a probe file proved that the new combination reports an inline assignment as a handler
- [x] `vite build` passes
- **Status:** complete

## Key Questions

Record important questions and replace them with answers as they are resolved.

1. [x] Which solar icon for the trigger? -> `i-solar:settings-linear` (user's choice, plan mode).
2. [x] How to navigate sections? -> horizontal `UTabs` (user's choice, plan mode).
3. [x] Scope? -> all config sections editable, single Save (the API replaces the whole config).

## Decisions Made

Record significant choices and the reason for each.

| Decision | Rationale |
|----------|-----------|
| One `Save` for the whole modal | `UpdateSettings` replaces the whole config: a per-section save would delete what is not sent |
| Form state differs from API shape: `id` number, attrs as key/value array, stable `uid` per row | int64 arrives as string; map keys cannot be edited in place; index keys break inputs after row removal |
| Errors keyed by index paths, cleared after add/remove/move | `UFormField` matches error names exactly; shifted indices would show stale errors under wrong rows |
| Footer `save` calls `form.submit()` instead of a submit button in the form | avoids accidental save on Enter inside inputs (checked in E2E) |
| `UTabs` with `unmount-on-hide="false"` and `slot: value` on items | keeps expanded groups / attrs when switching tabs; `UTabs` looks the content slot up by `item.slot` |
| `z-50` on the modal overlay and content | Nuxt UI 4.2.1 gives overlays no z-index and the header is `z-20` |
| Arrow icons from solar (`arrow-up-linear`, `arrow-down-linear`) | app icons are solar; lucide subset holds only Nuxt UI defaults |
| Verification build goes to a temp `outDir` | leave the user's `dist/` (release build of 0.0.24) untouched |
| E2E in headless Chromium over CDP instead of the `browse` extension | the paired browser was offline; `/Applications/Chromium.app` + Node 24 built-in WebSocket need no extra deps |
| `@formkit/drag-and-drop` (user's choice) and hand-rolled collapsible group blocks instead of `UAccordion` | the handle can not sit inside the accordion's button trigger, and the open state is kept by uid |
| The drag handle is a `span` with a single root and no comment in its template | a drag starts more reliably from something that is not a form control; a comment before the root makes a fragment in dev, and `data-drag-handle` would not reach the element |
| "Group name сдвинь влево, чтобы было на одном уровне с заголовком группы" read as: the name is edited in the header line itself (no label, a placeholder instead) | the label already sat at the left edge, so "to the left" can only mean the field moving into the header; told the user |
| Link to `<gitlab url>/-/user_settings/personal_access_tokens` | at first the `/-/profile/` path was used as the one that exists on older GitLab too; the user reported it as wrong, so it is the `user_settings` one now |
| Project rows stay on one line; the line of the field names shares its fixed column widths (`project-line` utility) | that is what was asked for, and fixed columns keep the names above their inputs |
| Comments only for what the code can not tell: a constraint of a library, a contract with the backend, a decision that would look like a mistake | the user's principle: structure and good names explain the code, comments are not to be sprinkled around; a comment that restates the code or its name goes, a weak name gets renamed |
| Rules in `src/domain/`, not in the composable | a composable is reactive state created per call; the rules are a pure function of the config and do not depend on the instance. The user asked for `domain` explicitly |
| One function per endpoint in `src/api/`, named after it; the address is set once in `client.ts` | the user allowed moving the existing calls too; five copies of the hardcoded address in four files were the last place where the backend was known |
| The wire format of the settings and its converters moved from the model to `api/settings.ts` | the api layer hands out and takes the model, so nobody else sees camelCase names and int64 strings |
| `apiErrorMessage()` instead of an interceptor | keeps the behaviour of the callers as it was, only the two copies of the same lookup go |
| Settings logic in a composable (`useSettingsForm`), not in a Pinia store | the settings are needed by the open modal only and are read anew every time: a store would be a global singleton for a single consumer |
| Rules as a pure function in the model (`validateSettings`), names of the single fields shared through `SETTINGS_FIELD` | validation and `UFormField name` end up in different modules once the sections are components; the constants keep them from drifting apart |
| Sections get the parts of the config they are about through `defineModel` and write into them; the form is submitted through `defineExpose` from the footer | props down, events up without creating a new object per keystroke; Enter in an input still saves nothing |
| `src/components/settings/` for the five settings components, names keep the `Settings` prefix | groups the feature; the auto-import (owned by the Nuxt UI plugin) registers by file name, so the global names and templates do not change. No folder-as-namespace: generic `Modal` / `Project` names would go global |
| E2E only against an in-browser API stub (CDP `Fetch.fulfillRequest`), never against port 8082 | the user's real backend (started from GoLand, cwd `../glmr`, real token in the config) runs on 8082; a test that saves hit it once, see the errors table |

## Errors Encountered

Record each distinct error, the attempt number, and the resolution. Change the approach before retrying a failed action.

| Error | Attempt | Resolution |
|-------|---------|------------|
| TS2345 in `SettingsGroups.vue`: indexed access is `T \| undefined` (`noUncheckedIndexedAccess` is on) | 1 | guard before the swap |
| TS2532 in `SettingsModal.vue`: `TABS[0]` possibly undefined | 1 | `TABS` declared `as const`, `ref<string>` |
| E2E: tab content stayed empty | 1 | `UTabs` renders `item.slot`, not `item.value`: added `slot: value` |
| E2E: inputs were ~170px wide, URL truncated | 1 | `UInput` / `UInputTags` are not full width: `class="w-full"` |
| E2E script: tabs did not switch on `.click()` | 1 | Reka `TabsTrigger` switches on mousedown / focus: dispatch `mousedown` |
| E2E script: wrong elements picked by `[data-slot=item]` / `[data-slot=header]` | 2 | tags and the modal header use the same slots: filter by first child `[data-slot=header]` |
| TS2322 from the IDE on `@click="settingsOpen = true"`, while `vue-tsc -b` of the repo was clean | 1 | an inline assignment is a handler returning boolean, which the `onClick` of UButton (`void | Promise<void>`) refuses; the IDE runs a newer vue-tsc (3.4.4 shows it, the repo had 3.1.5; the 6.0.3 quoted at first is the TypeScript version). Named functions instead, and the vue-tsc of the repo is 3.4.4 since Phase 19 |
| TS6133: `ConfigEditor`, `ConfigGitlab`, `ConfigJira` imported in `api/settings.ts` but unused | 1 | they are reached through `new Config()` only: the imports go |
| E2E step11: the failed save reported "Network Error" instead of the gateway message | 1 | the stub answered the preflight of a failing path with the error too; the preflight must get its 204 first |
| E2E: `navigator.clipboard.readText` failed with "Document is not focused" | 1 | `Emulation.setFocusEmulationEnabled` in the harness |
| The tooltip of "Local path" came out truncated | 1 | UTooltip is one line by default (`h-6`, `truncate`): `h-auto max-w-72` on the content and `whitespace-normal` on the text |
| E2E: a drag did not start, and an off-panel press even closed the modal | 1 | the handle was scrolled out of the panel: bring both elements into view before a drag |
| E2E: the drop did not reorder | 1 | a pointer near the edge of the panel makes the browser auto-scroll it during the drag: keep drag points away from the edges |
| TS2322: `v-model="projects[index]"` is `T \| undefined` | 1 | pass the iterated item: `:model-value="project"` |
| vue-tsc / vite "failed" once | 1 | `&&` short-circuited after a syntax check and they ran in the wrong directory (harness only) |
| 2026-12-20 12:00: a follow-up check saved into the user's real `../glmr/glmr-config.yaml` (appended `show_starred: true`) | 1 | the scratch backend could not bind 10002 (the user's GoLand backend was running) and the port check used a wrong `lsof` syntax; removed the appended line in place (same inode, backend reloaded it), then replaced the harness with an in-browser stub and deleted the scripts that could write |

## Notes

- Update phase status as work progresses: `pending` to `in_progress` to `complete`.
- Re-read the goal and next step before major decisions.
- Log errors promptly so failed approaches are not repeated.
