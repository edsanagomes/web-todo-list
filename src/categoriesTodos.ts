import { elements, Url } from './dom'
import type { Category, CategoryTodo } from './types'

const { todoCategorySelect } = elements

export async function getCategoryTodos(): Promise<CategoryTodo[]> {
  try {
    const response = await fetch(`${Url}/categories_todos`)
    if (!response.ok) {
      throw new Error()
    }
    return await response.json()
  } catch {
    throw new Error('emptyCategoryNameErrorMessage')
  }
}

export async function createCategoryTodo(
  categoryId: number,
  todoId: number,
): Promise<void> {
  try {
    const response = await fetch(`${Url}/categories_todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        category_id: categoryId,
        todo_id: todoId,
      }),
    })
    if (!response.ok) {
      throw new Error()
    }
  } catch {
    throw new Error('Unable to link category to todo !')
  }
}

export function renderCategorySelect(categories: Category[]) {
  if (!todoCategorySelect) return
  categories.forEach((category) => {
    const option = document.createElement('option')
    option.value = String(category.id)
    option.textContent = category.title
    todoCategorySelect.appendChild(option)
  })
}
