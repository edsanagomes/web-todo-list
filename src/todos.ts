import { createTodos, getTodos } from './api'
import { createCategoryTodo, getCategoryTodos } from './categoriesTodos'
import { elements } from './dom'
import { categoryTodo } from './main'
import type { Todo } from './types'

const {
  dateInput,
  errorMessage,
  input,
  today,
  deleteErrorMessage,
  todoCategorySelect,
} = elements

export async function addTodo(todos: Todo[], renderTodos: () => void) {
  if (!dateInput || !errorMessage || !input || !todoCategorySelect) {
    throw new Error('Fatal Error: A required DOM element could not be found.')
  }
  const text = input.value.trim()
  if (text === '') {
    errorMessage.textContent = 'Please add a task !'
    return
  }
  if (dateInput.value !== '' && dateInput.value < today) {
    errorMessage.textContent = 'Selected date cannot be in the past !'
    return
  }
  errorMessage.textContent = ''
  try {
    const createdTodo = await createTodos({
      title: text,
      due_date: dateInput.value || null,
      done: false,
      content: null,
    })

    if (todoCategorySelect.value !== '') {
      await createCategoryTodo(Number(todoCategorySelect.value), createdTodo.id)
    }

    const [updatedTodos, updatedLinks] = await Promise.all([
      getTodos(),
      getCategoryTodos(),
    ])

    todos.length = 0
    todos.push(...updatedTodos)

    categoryTodo.length = 0
    categoryTodo.push(...updatedLinks)

    renderTodos()
    input.value = ''
    dateInput.value = ''
    todoCategorySelect.value = ''
  } catch {
    errorMessage.textContent = deleteErrorMessage
  }
}
