# Task Manager

Kanban-style task board built with Angular 21, Angular Material, and CDK Drag & Drop. Data is loaded from local JSON in assets to simulate API calls.

## Features
- Three-column board: To Do, In Progress, Done
- Drag & drop reordering and moving between columns
- Signal-based state management
- Add/Edit/Delete task dialogs
- Progress/statistics section
- Reusable pipes for due-date and completion labels

## Tech Stack
- Angular 21, Standalone APIs
- Angular Material, CDK Drag & Drop
- RxJS signals and operators
- Vitest test runner via Angular CLI unit-test builder

## Requirements
- Node.js LTS (recommended)
- npm (installed with Node.js)

## Setup
```bash
npm install
```

## Development
Start the dev server:
```bash
ng serve
```
Open http://localhost:4200/  
The app live-reloads on source changes.

## Build
```bash
ng build
```
Artifacts are emitted to dist/.

## Tests
Run unit tests:
```bash
ng test
```
On some Windows setups, PowerShell execution policy may block scripts. Run this in the terminal first if needed:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

### What’s Covered
- Pipes: due/overdue labeling and completed-date labeling
- Service: HTTP calls to assets JSON (HttpTestingController)
- Components: task board behaviors (filter updates, drag/drop reordering) and output event emissions

## Project Structure (high level)
- src/app/core
  - models: task and statistics types
  - services: data access (reads assets JSON)
  - pipes: is-overdue and completed-date formatting
- src/app/task-list
  - task-list.component.*: board container
  - components/: task-card, list-header, progress-section
- src/app/shared/dialog
  - confirm-dialog and add-edit-task-dialog components
- src/assets/data
  - tasks.json, statistics.json (mock data)

## JSDoc
Key services, components, and pipes include concise JSDoc for methods and inputs to aid navigation and maintenance.

## Formatting
Prettier is included in devDependencies. You can format files with:
```bash
npx prettier --write .
```

## Troubleshooting
- PowerShell cannot run npm/ng: run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` in the current terminal session.
- No tests detected: ensure you run `ng test` from the project root and that `.spec.ts` files are present under `src/`.
