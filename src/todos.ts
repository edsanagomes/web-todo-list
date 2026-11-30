import { createTodos, getTodos } from './api'
import { elements } from './dom'
import type { todo } from './types'

const { dateInput, errorMessage, input, today } = elements

export async function addTodo(todos: todo[], renderTodos: () => void) {
  if (!dateInput || !errorMessage || !input) {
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
    await createTodos({
      title: text,
      due_date: dateInput.value || null,
      done: false,
      content: null,
    })
    const data = await getTodos()
    todos.length = 0
    todos.push(...data)
    renderTodos()
    input.value = ''
    dateInput.value = ''
  } catch {
    errorMessage.textContent = 'Unable to create the task, please try again'
  }
}
