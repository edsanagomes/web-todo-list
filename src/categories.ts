import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from './api'
import { renderCategorySelect } from './categoriesTodos'
import { elements } from './dom'
import { categories } from './main'
import type { Category } from './types'

const {
  categoryNameInput,
  categoryColorInput,
  categoriesList,
  errorMessage,
  loadErrorMessage,
  missingDomErrorMessage,
} = elements

function createColorBadge(color: string): HTMLSpanElement {
  const badge = document.createElement('span')
  badge.classList.add('category-color-badge')
  badge.style.backgroundColor = color
  return badge
}

function createSaveButton(
  category: Category,
  editNameInput: HTMLInputElement,
  editColorInput: HTMLInputElement,
): HTMLButtonElement {
  const saveBtn = document.createElement('button')
  saveBtn.type = 'button'
  saveBtn.textContent = 'Save'
  saveBtn.classList.add('btn')
  saveBtn.addEventListener('click', async () => {
    const updatedName = editNameInput.value.trim()
    const updatedColor = editColorInput.value

    if (!updatedName) {
      if (errorMessage) {
        errorMessage.textContent = 'Category name cannot be empty !'
      }
      return
    }

    if (errorMessage) {
      errorMessage.textContent = ''
    }

    try {
      await updateCategory(category.id, updatedName, updatedColor)
      category.title = updatedName
      category.color = updatedColor
      renderCategories()
    } catch {
      if (errorMessage) {
        errorMessage.textContent = loadErrorMessage
      }
    }
  })
  return saveBtn
}

function createDeleteButton(category: Category): HTMLButtonElement {
  const deleteBtn = document.createElement('button')
  deleteBtn.type = 'button'
  deleteBtn.textContent = 'Delete'
  deleteBtn.classList.add('btn', 'remove-btn')
  deleteBtn.addEventListener('click', async () => {
    if (errorMessage) {
      errorMessage.textContent = ''
    }

    try {
      await deleteCategory(category.id)
      const remaining = categories.filter((itemEl) => itemEl.id !== category.id)
      categories.length = 0
      categories.push(...remaining)
      renderCategories()
      renderCategorySelect(categories)
    } catch {
      if (errorMessage) {
        errorMessage.textContent = loadErrorMessage
      }
    }
  })
  return deleteBtn
}

function createCategoryItem(category: Category): HTMLLIElement {
  const item = document.createElement('li')
  item.classList.add('category-item')
  const badge = createColorBadge(category.color)
  const nameSpan = document.createElement('span')
  nameSpan.textContent = category.title
  const editNameInput = document.createElement('input')
  editNameInput.type = 'text'
  editNameInput.value = category.title
  editNameInput.setAttribute('aria-label', `Edit ${category.title} name`)
  const editColorInput = document.createElement('input')
  editColorInput.type = 'color'
  editColorInput.value = category.color
  editColorInput.setAttribute('aria-label', `Edit ${category.title} color`)
  const saveBtn = createSaveButton(category, editNameInput, editColorInput)
  const deleteBtn = createDeleteButton(category)
  item.appendChild(badge)
  item.appendChild(nameSpan)
  item.appendChild(editNameInput)
  item.appendChild(editColorInput)
  item.appendChild(saveBtn)
  item.appendChild(deleteBtn)
  return item
}

export function renderCategories() {
  if (!categoriesList) {
    throw new Error(missingDomErrorMessage)
  }
  categoriesList.innerHTML = ''
  categories.forEach((category) => {
    categoriesList.appendChild(createCategoryItem(category))
  })
}

export async function addCategory(
  categories: Category[],
  renderCategories: () => void,
) {
  if (!categoryNameInput || !categoryColorInput) {
    throw new Error('Fatal Error: A required DOM element could not be found.')
  }

  const title = categoryNameInput.value.trim()
  const color = categoryColorInput.value || '#000000'

  if (!title) {
    if (errorMessage) {
      errorMessage.textContent = 'Please add a category name !'
    }
    return
  }

  if (errorMessage) {
    errorMessage.textContent = ''
  }

  try {
    await createCategory({ title, color })
    const data = await getCategories()
    categories.length = 0
    categories.push(...data)

    renderCategories()
    renderCategorySelect(categories)
    categoryNameInput.value = ''
  } catch {
    if (errorMessage) {
      errorMessage.textContent = loadErrorMessage
    }
  }
}
