export type Todo = {
  id: number
  title: string
  content: string | null
  done: boolean
  due_date: string | null
}

export type Category = {
  id: number
  title: string
  color: string
}

export interface CategoryTodo {
  category_id: number
  todo_id: number
}
