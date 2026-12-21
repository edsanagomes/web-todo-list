# Web todo app

This is my first todoList app using [TypeScript](https://www.typescriptlang.org/), [vite](https://vite.dev/) and [RESTful API](https://docs.postgrest.org/en/v12/references/api/tables_views.html)

## Features
    
- Create, delete and edit categories and todos
- Edit the name and color of a category
- Add tasks with an optional due date
- Assign, change or remove the category of an existing task
- Filter tasks by category
- Delete all tasks or all categories with confirmation

## Prerequisites

Before running the project, make sure you have the following tools installed:
- [Node.js](https://nodejs.org) version 24 recommended via [fnm](https://github.com/Schniz/fnm?tab=readme-ov-file#installation)
- [Pnpm](https://pnpm.io/installation#on-posix-systems) version 10

## Setup

1. Clone this repository and move to the project folder:
```bash
   git clone git@github.com:edsanagomes/web-todo-list.git
   cd web-todo-list
```
2. Install the dependencies with `pnpm i`

3. Start the app with `pnpm dev`

4. Open [localhost:5173](http://localhost:5173/) in your browser

## Important commands before commits

- `pnpm check-types` : run the [TypeScript](https://www.typescriptlang.org/) will verify the project type correctness
- `pnpm format` : to format all project files
- `pnpm lint` : to run the [biome](https://biomejs.dev/) linter and catch some errors statically
