import './style.css'
import { deleteTodos, getTodos, updateTodos } from './api.ts'
import { elements } from './dom'
import { addTodo } from './todos'
import type { todo } from './types.ts'

const { input, button, list, deleteAllBtn, overdueMessage, errorMessage } =
  elements
const todos: todo[] = []
const requiredDomErreur =
  'Fatal Error: A required DOM element could not be found.'

if (!input || !button || !deleteAllBtn) {
  // ! - if elements doesn't exist
  throw new Error(requiredDomErreur)
}

function renderTodos() {
  // display all todos in the list
  if (!list || !errorMessage) {
    throw new Error(requiredDomErreur)
  }
  list.innerHTML = ''
  todos.forEach((todo) => {
    const item = document.createElement('li')
    if (todo.due_date) {
      item.classList.add(getUrgencyColor(todo.due_date))
    }
    const checkbox = createCheckbox(todo)
    const span = createSpan(todo.title)
    const dateParagraph = createDateElement(todo.due_date)
    const removeBtn = createRemoveButton()
    removeBtn.addEventListener('click', async () => {
      errorMessage.textContent = ''
      try {
        await deleteTodos(todo.id)
        const todosRestant = todos.filter((el) => el.id !== todo.id)
        todos.length = 0
        todos.push(...todosRestant)
        renderTodos()
      } catch {
        errorMessage.textContent = 'Unable to delete the task, please try again'
      }
    })

    item.appendChild(checkbox)
    item.appendChild(span)
    item.appendChild(dateParagraph)
    item.appendChild(removeBtn)
    list.appendChild(item)
  })
  checkOverdueAlert()
}

function createCheckbox(todo: todo): HTMLInputElement {
  if (!errorMessage) {
    throw new Error(requiredDomErreur)
  }
  const checkbox = document.createElement('input')
  checkbox.type = 'checkbox'
  checkbox.checked = todo.done
  checkbox.addEventListener('change', async () => {
    errorMessage.textContent = ''
    try {
      await updateTodos(todo.id, checkbox.checked)
      todo.done = checkbox.checked
      checkOverdueAlert()
    } catch {
      checkbox.checked = todo.done
      errorMessage.textContent = 'Unable to update the task, please try again'
    }
  })
  return checkbox
}

function checkOverdueAlert() {
  if (!overdueMessage) return
  const hasOverdue = todos.some((todo) => {
    if (!todo.due_date || todo.done) return false
    return getUrgencyColor(todo.due_date) === 'urgent-overdue'
  })
  if (hasOverdue) {
    overdueMessage.style.display = 'block'
  } else {
    overdueMessage.style.display = 'none'
  }
}

function createDateElement(date: string | null): HTMLParagraphElement {
  const dateParagraph = document.createElement('p')
  if (date) {
    const timeElement = document.createElement('time')
    timeElement.dateTime = date
    timeElement.textContent = date
    dateParagraph.appendChild(timeElement)
  } else {
    dateParagraph.textContent = 'no due date'
  }
  return dateParagraph
}

function createRemoveButton(): HTMLButtonElement {
  const removeBtn = document.createElement('button')
  removeBtn.type = 'button'
  const icon = document.createElement('img')
  removeBtn.appendChild(icon)
  icon.src = 'src/delete_icon.svg'
  icon.alt = 'Delete'
  removeBtn.classList.add('remove-btn')
  return removeBtn
}

function createSpan(text: string): HTMLSpanElement {
  const span = document.createElement('span')
  span.textContent = text
  return span
}

function getUrgencyColor(dateString: string): string {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const due = new Date(`${dateString}T00:00:00`)
  const daysLeft = Math.round(
    (due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
  )
  if (daysLeft < 0) return 'urgent-overdue'
  if (daysLeft === 0) return 'urgent-today'
  if (daysLeft <= 4) return 'urgent-soon'
  return 'urgent-later'
}

async function deleteAll() {
  if (!errorMessage) {
    throw new Error(requiredDomErreur)
  }
  errorMessage.textContent = ''
  try {
    for (const todo of todos) {
      await deleteTodos(todo.id)
    }
    todos.length = 0
    renderTodos()
  } catch {
    errorMessage.textContent = 'Unable to delete the tasks, please try again'
  }
}

async function loadTodos() {
  if (!errorMessage) {
    throw new Error(requiredDomErreur)
  }
  try {
    const data = await getTodos()
    todos.push(...data)
    renderTodos()
  } catch {
    errorMessage.textContent = 'Unable to load the tasks, please try again'
  }
}

button.addEventListener('click', () => {
  addTodo(todos, renderTodos)
})
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTodo(todos, renderTodos)
  }
})

deleteAllBtn.addEventListener('click', deleteAll)
loadTodos()
