export const elements = {
  input: document.querySelector<HTMLInputElement>('#todo-input'),
  button: document.querySelector<HTMLButtonElement>('#add-todo-button'),
  list: document.querySelector<HTMLUListElement>('#todo-elements'),
  errorMessage: document.querySelector<HTMLParagraphElement>('#error-message'),
  deleteAllBtn: document.querySelector<HTMLButtonElement>('#delete-all'),
  dateInput: document.querySelector<HTMLInputElement>('#todo-date-input'),
  overdueMessage:
    document.querySelector<HTMLParagraphElement>('#overdue-message'),
  deleteErrorMessage: 'Unable to delete the task, please try again',
  categoryNameInput: document.querySelector<HTMLInputElement>(
    '#category-name-input',
  ),
  categoryColorInput: document.querySelector<HTMLInputElement>(
    '#category-color-input',
  ),
  categoryAddButton: document.querySelector<HTMLButtonElement>(
    '#category-add-button',
  ),
  categoriesList: document.querySelector<HTMLUListElement>(
    '#categories-elements',
  ),
  todoCategorySelect: document.querySelector<HTMLSelectElement>(
    '#todo-category-select',
  ),
  deleteAllCategoriesBtn: document.querySelector<HTMLButtonElement>(
    '#delete-all-categories',
  ),
  missingDomErrorMessage:
    'Fatal Error: A required DOM element could not be found !',
  emptyCategoryNameErrorMessage: 'Unable to retrieve category todos !',
  today: new Date().toLocaleDateString('en-CA'),
  loadErrorMessage: 'Something went wrong, please try again !',
  todoFilterSelect: document.querySelector<HTMLSelectElement>(
    '#todo-filter-select',
  ),
}

export const Url = 'https://api.todos.in.jt-lab.ch'
