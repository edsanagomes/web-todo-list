import './style.css'
import {
  deleteTodos,
  getCategories,
  getCategoryTodos,
  getTodos,
  updateTodos,
} from './api.ts'
import {
  addCategory,
  deleteAllCategories,
  renderCategories,
} from './categories'
import {
  createCategoryEditSelect,
  getFilteredTodos,
  renderCategorySelect,
  renderFilterSelect,
} from './categoriesTodos'
import { elements } from './dom'
import { addTodo } from './todos'
import type { Category, CategoryTodo, Todo } from './types.ts'

export const categories: Category[] = []
export const categoryTodo: CategoryTodo[] = []

const {
  input,
  button,
  list,
  deleteAllBtn,
  deleteAllCategoriesBtn,
  overdueMessage,
  errorMessage,
  deleteErrorMessage,
  loadErrorMessage,
  categoryNameInput,
  categoryAddButton,
  todoFilterSelect,
} = elements
const todos: Todo[] = []
const requiredDomErreur =
  'Fatal Error: A required DOM element could not be found.'

if (
  !input ||
  !button ||
  !deleteAllBtn ||
  !categoryAddButton ||
  !categoryNameInput
) {
  // ! - if elements doesn't exist
  throw new Error(requiredDomErreur)
}

function createTodoRemoveButton(
  todo: Todo,
  errorMessageEl: HTMLParagraphElement,
): HTMLButtonElement {
  const removeBtn = createRemoveButton()
  removeBtn.addEventListener('click', async () => {
    errorMessageEl.textContent = ''
    try {
      await deleteTodos(todo.id)
      const todosRestant = todos.filter((el) => el.id !== todo.id)
      todos.length = 0
      todos.push(...todosRestant)
      renderTodos()
    } catch {
      errorMessageEl.textContent = deleteErrorMessage
    }
  })
  return removeBtn
}

function createTodoItem(
  todo: Todo,
  errorMessageEl: HTMLParagraphElement,
): HTMLLIElement {
  const item = document.createElement('li')
  if (todo.due_date) {
    item.classList.add(getUrgencyColor(todo.due_date))
  }
  const checkbox = createCheckbox(todo)
  const span = createSpan(todo.title)
  const categorySelect = createCategoryEditSelect(
    todo,
    item,
    categories,
    categoryTodo,
    renderTodos,
    requiredDomErreur,
  )
  const dateParagraph = createDateElement(todo.due_date)
  const removeBtn = createTodoRemoveButton(todo, errorMessageEl)

  item.append(checkbox, span, categorySelect, dateParagraph, removeBtn)
  return item
}

function renderTodos() {
  // display all todos in the list
  if (!list || !errorMessage) {
    throw new Error(requiredDomErreur)
  }
  list.innerHTML = ''
  getFilteredTodos(todos, categoryTodo).forEach((todo) => {
    list.appendChild(createTodoItem(todo, errorMessage))
  })
  checkOverdueAlert()
}

function createCheckbox(todo: Todo): HTMLInputElement {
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
      errorMessage.textContent = deleteErrorMessage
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
  if (!window.confirm('Are you sure you want to delete all todos?')) {
    return
  }
  errorMessage.textContent = ''
  try {
    for (const todo of [...todos]) {
      await deleteTodos(todo.id)
    }
    todos.length = 0
    categoryTodo.length = 0
    renderTodos()
  } catch {
    errorMessage.textContent = deleteErrorMessage
  }
}

async function loadTodos() {
  if (!errorMessage) {
    throw new Error(requiredDomErreur)
  }
  try {
    const [fetchedTodos, fetchedCategories, fetchedLinks] = await Promise.all([
      getTodos(),
      getCategories(),
      getCategoryTodos(),
    ])
    todos.splice(0, todos.length, ...fetchedTodos)
    categories.splice(0, categories.length, ...fetchedCategories)
    categoryTodo.splice(0, categoryTodo.length, ...fetchedLinks)
    renderCategories(categories)
    renderCategorySelect(categories)
    renderFilterSelect(categories)
    renderTodos()
  } catch {
    errorMessage.textContent = loadErrorMessage
  }
}

button.addEventListener('click', () => {
  addTodo(todos, categoryTodo, renderTodos)
})
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTodo(todos, categoryTodo, renderTodos)
  }
})
categoryAddButton.addEventListener('click', () => {
  addCategory(categories, renderCategories)
})
categoryNameInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addCategory(categories, renderCategories)
  }
})

deleteAllBtn.addEventListener('click', deleteAll)
deleteAllCategoriesBtn?.addEventListener('click', () => {
  deleteAllCategories(categories)
})
loadTodos()
todoFilterSelect?.addEventListener('change', renderTodos)
