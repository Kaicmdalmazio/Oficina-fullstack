import { defineStore } from 'pinia'
import axios from 'axios'
import type { itemTodo } from '@/api/itemType'

// URL da nossa API falsa
const entityTodoApi = 'http://localhost:5130/api/Todo'

export const useTodoStore = defineStore('todo', {
  // Estado da aplicação (dados)
  state: () => ({
    todos: [] as itemTodo[],
  }),

  // Getters (dados calculados)
  getters: {
    getTodos: (state) => state.todos,
  },

  // Actions (funções que modificam o estado)
  actions: {
    // Buscar todas as tarefas
    async fetchTodos() {
      try {
        const response = await axios.get<itemTodo[]>(`${entityTodoApi}`)
        this.todos = response.data
      } catch (error) {
        console.error('Erro ao carregar lista de tarefas!', error)
      }
    },

    // Adicionar nova tarefa
    async addTodo(data: { descricao: string }) {
      try {
        const response = await axios.post<itemTodo>(`${entityTodoApi}`, {
          ...data,
          completo: false,
        })
        this.todos.push(response.data)
      } catch (error) {
        console.error('Erro ao adicionar tarefa:', error)
      }
    },

    // Atualizar tarefa existente
    async updateTodo(id: string, data: Partial<itemTodo>) {
      try {
        await axios.put<itemTodo>(`${entityTodoApi}/${id}`, data)
        const todo = this.todos.find((todo) => todo.id === id)
        if (todo) Object.assign(todo, data)
      } catch (error) {
        console.error('Erro ao atualizar tarefa:', error)
      }
    },

    // Marcar/desmarcar como concluída
    async updateToggleTodo(id: string, completo: boolean) {
      try {
        await axios.patch(`${entityTodoApi}/${id}/toggle`, { completo })
        const todo = this.todos.find((todo) => todo.id === id)
        if (todo) todo.completo = completo
      } catch (error) {
        console.error('Erro ao atualizar check da tarefa:', error)
      }
    },

    // Deletar tarefa
    async deleteTodo(id: string) {
      try {
        await axios.delete(`${entityTodoApi}/${id}`)
        this.todos = this.todos.filter((todo) => todo.id !== id)
      } catch (error) {
        console.error('Erro ao deletar tarefa:', error)
      }
    },
  },
})