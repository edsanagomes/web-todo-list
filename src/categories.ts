import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from './api'
import { renderCategorySelect, renderFilterSelect } from './categoriesTodos'
import { elements } from './dom'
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
  categories: Category[],
  renderCategories: (categories: Category[]) => void,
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
      renderCategories(categories)
    } catch {
      if (errorMessage) {
        errorMessage.textContent = loadErrorMessage
      }
    }
  })
  return saveBtn
}

function createDeleteButton(
  category: Category,
  categories: Category[],
  renderCategories: (categories: Category[]) => void,
): HTMLButtonElement {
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
      renderCategories(categories)
      renderCategorySelect(categories)
    } catch {
      if (errorMessage) {
        errorMessage.textContent = loadErrorMessage
      }
    }
  })
  return deleteBtn
}

function createCategoryItem(
  category: Category,
  categories: Category[],
  renderCategories: (categories: Category[]) => void,
): HTMLLIElement {
  const item = document.createElement('li')
  item.classList.add('category-item')
  const badge = createColorBadge(category.color)
  const nameSpan = document.createElement('span')
  nameSpan.textContent = category.title
  const editNameInput = document.createElement('input')
  editNameInput.type = 'text'
  editNameInput.value = ''
  editNameInput.placeholder = 'edit a category'
  editNameInput.setAttribute('aria-label', `Edit ${category.title} name`)
  const editColorInput = document.createElement('input')
  editColorInput.type = 'color'
  editColorInput.value = category.color
  editColorInput.setAttribute('aria-label', `Edit ${category.title} color`)
  const saveBtn = createSaveButton(
    category,
    editNameInput,
    editColorInput,
    categories,
    renderCategories,
  )
  const deleteBtn = createDeleteButton(category, categories, renderCategories)

  editNameInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      saveBtn.click()
    }
  })

  item.appendChild(badge)
  item.appendChild(nameSpan)
  item.appendChild(editNameInput)
  item.appendChild(editColorInput)
  item.appendChild(saveBtn)
  item.appendChild(deleteBtn)
  return item
}

export function renderCategories(categories: Category[]) {
  if (!categoriesList) {
    throw new Error(missingDomErrorMessage)
  }
  categoriesList.innerHTML = ''
  categories.forEach((category) => {
    categoriesList.appendChild(
      createCategoryItem(category, categories, renderCategories),
    )
  })
  renderCategorySelect(categories)
  renderFilterSelect(categories)
}

export async function deleteAllCategories(categories: Category[]) {
  if (!window.confirm('Are you sure you want to delete all categories?')) {
    return
  }
  if (errorMessage) {
    errorMessage.textContent = ''
  }
  try {
    for (const category of [...categories]) {
      await deleteCategory(category.id)
    }
    categories.length = 0
    renderCategories(categories)
  } catch {
    if (errorMessage) {
      errorMessage.textContent = loadErrorMessage
    }
  }
}

export async function addCategory(
  categories: Category[],
  renderCategories: (categories: Category[]) => void,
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
    renderCategories(categories)
    renderCategorySelect(categories)
    categoryNameInput.value = ''
  } catch {
    if (errorMessage) {
      errorMessage.textContent = loadErrorMessage
    }
  }
}
