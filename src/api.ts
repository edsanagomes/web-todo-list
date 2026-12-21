import { Url } from './dom'
import type { Category, CategoryTodo, Todo } from './types'

export async function getTodos(): Promise<Todo[]> {
  const response = await fetch(`${Url}/todos`)
  if (!response.ok) {
    throw new Error('Unable to retrieve tasks !')
  }
  return await response.json()
}

export async function createTodos(newTodo: Omit<Todo, 'id'>): Promise<Todo> {
  try {
    const response = await fetch(`${Url}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify(newTodo),
    })
    if (!response.ok) {
      throw new Error()
    }
    const created: Todo[] = await response.json()
    return created[0]
  } catch {
    throw new Error('Unable to create task !')
  }
}

export async function updateTodos(id: number, done: boolean): Promise<void> {
  const response = await fetch(`${Url}/todos?id=eq.${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done: done }),
  })
  if (!response.ok) {
    throw new Error('Unable to update task !')
  }
}

export async function deleteTodos(id: number): Promise<void> {
  const response = await fetch(`${Url}/todos?id=eq.${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error('Unable to delete task !')
  }
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${Url}/categories`)
  if (!response.ok) {
    throw new Error('Unable to retrieve categories !')
  }
  return await response.json()
}

export async function createCategory(
  newCategory: Omit<Category, 'id'>,
): Promise<void> {
  const response = await fetch(`${Url}/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newCategory),
  })
  if (!response.ok) {
    throw new Error('Unable to create category !')
  }
}

export async function updateCategory(
  id: number,
  title: string,
  color: string,
): Promise<void> {
  const response = await fetch(`${Url}/categories?id=eq.${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: title, color: color }),
  })
  if (!response.ok) {
    throw new Error('Unable to update category !')
  }
}

export async function deleteCategory(id: number): Promise<void> {
  const response = await fetch(`${Url}/categories?id=eq.${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error('Unable to delete category !')
  }
}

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

export async function updateCategoryTodo(
  todoId: number,
  categoryId: number,
): Promise<void> {
  const response = await fetch(`${Url}/categories_todos?todo_id=eq.${todoId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ category_id: categoryId }),
  })
  if (!response.ok) {
    throw new Error('Unable to update todo category !')
  }
}

export async function deleteCategoryTodo(todoId: number): Promise<void> {
  const response = await fetch(`${Url}/categories_todos?todo_id=eq.${todoId}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error('Unable to remove todo category !')
  }
}
