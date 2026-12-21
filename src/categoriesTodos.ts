import {
  createCategoryTodo,
  deleteCategoryTodo,
  getCategoryTodos,
  updateCategoryTodo,
} from './api'
import { elements } from './dom'
import type { Category, CategoryTodo, Todo } from './types'

const { todoCategorySelect, todoFilterSelect, errorMessage, loadErrorMessage } =
  elements

export function renderCategorySelect(categories: Category[]) {
  if (!todoCategorySelect) return
  todoCategorySelect.innerHTML = '<option value="">assign a category</option>'
  categories.forEach((category) => {
    const option = document.createElement('option')
    option.value = String(category.id)
    option.textContent = category.title
    todoCategorySelect.appendChild(option)
  })
}

export function renderFilterSelect(categories: Category[]) {
  if (!todoFilterSelect) return
  const previousValue = todoFilterSelect.value
  todoFilterSelect.innerHTML =
    '<option value="">all</option><option value="none">no category</option>'
  categories.forEach((category) => {
    const option = document.createElement('option')
    option.value = String(category.id)
    option.textContent = category.title
    todoFilterSelect.appendChild(option)
  })
  const stillExists =
    previousValue === 'none' ||
    categories.some((category) => String(category.id) === previousValue)
  todoFilterSelect.value = stillExists ? previousValue : ''
}

export function getFilteredTodos(
  todos: Todo[],
  categoryTodo: CategoryTodo[],
): Todo[] {
  if (!todoFilterSelect || todoFilterSelect.value === '') return todos
  if (todoFilterSelect.value === 'none') {
    return todos.filter(
      (todo) => !categoryTodo.some((entry) => entry.todo_id === todo.id),
    )
  }
  return todos.filter((todo) => {
    const link = categoryTodo.find((entry) => entry.todo_id === todo.id)
    return link?.category_id === Number(todoFilterSelect.value)
  })
}

export function createCategoryEditSelect(
  todo: Todo,
  item: HTMLLIElement,
  categories: Category[],
  categoryTodo: CategoryTodo[],
  renderTodos: () => void,
  requiredDomErreur: string,
): HTMLSelectElement {
  const select = document.createElement('select')
  select.setAttribute('aria-label', `Change category of ${todo.title}`)
  const emptyOption = document.createElement('option')
  emptyOption.value = ''
  emptyOption.textContent = 'no category'
  select.appendChild(emptyOption)
  categories.forEach((category) => {
    const option = document.createElement('option')
    option.value = String(category.id)
    option.textContent = category.title
    select.appendChild(option)
  })
  const currentLink = categoryTodo.find((entry) => entry.todo_id === todo.id)
  const currentCategory = currentLink
    ? categories.find((cat) => cat.id === currentLink.category_id)
    : undefined
  select.value = currentCategory ? String(currentCategory.id) : ''
  item.style.borderColor = currentCategory
    ? currentCategory.color
    : 'transparent'
  select.addEventListener('change', async () => {
    if (!errorMessage) {
      throw new Error(requiredDomErreur)
    }
    errorMessage.textContent = ''
    const previousLink = categoryTodo.find((entry) => entry.todo_id === todo.id)
    try {
      if (select.value === '') {
        if (previousLink) {
          await deleteCategoryTodo(todo.id)
        }
      } else if (previousLink) {
        await updateCategoryTodo(todo.id, Number(select.value))
      } else {
        await createCategoryTodo(Number(select.value), todo.id)
      }
      const updatedLinks = await getCategoryTodos()
      categoryTodo.splice(0, categoryTodo.length, ...updatedLinks)
      renderTodos()
    } catch {
      select.value = previousLink ? String(previousLink.category_id) : ''
      errorMessage.textContent = loadErrorMessage
    }
  })
  return select
}
