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
  today: new Date().toLocaleDateString('en-CA'),
  loadErrorMessage: 'Unable to delete the category, please try again',
}

export const Url = 'https://api.todos.in.jt-lab.ch'
