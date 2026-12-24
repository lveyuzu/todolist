# To-Do List App

A simple to-do list web app built by a team of 5 as a Git/GitHub demo.
Each feature was built on its own branch and merged into `main` with a pull request.

## Features
- Add tasks (empty tasks are ignored)
- Delete tasks
- Mark tasks as done (with strikethrough)
- Counter showing how many tasks are left
- Tasks are saved in your browser (localStorage), so they survive a refresh
- Filter by All / Active / Done
- Clear all done tasks
- Edit a task by double-clicking it (Enter saves, Esc cancels)

## How to run
Open `index.html` in any browser. No install needed.

## Project structure
| File         | What it does              |
|--------------|---------------------------|
| `index.html` | Page layout               |
| `style.css`  | Styling                   |
| `app.js`     | All the to-do list logic  |

## Team & branches
| Person   | Branch                     | Feature                           |
|----------|----------------------------|-----------------------------------|
| Person 1 | `feature/add-tasks`        | Add tasks                         |
| Person 2 | `feature/delete-tasks`     | Delete tasks                      |
| Person 3 | `feature/complete-tasks`   | Mark done + tasks-left counter    |
| Person 4 | `feature/local-storage`    | Save tasks in the browser         |
| Person 5 | `feature/filters-styling`  | Filters, clear done, styling      |

## Git workflow we used
1. `git checkout -b feature/<name>` — make a branch for your feature
2. Commit your work: `git add .` then `git commit -m "message"`
3. `git push -u origin feature/<name>`
4. Open a pull request on GitHub
5. Merge the pull request into `main`
