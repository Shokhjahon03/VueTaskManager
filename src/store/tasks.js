import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([])
  const loading = ref(false)
  const error = ref(null)

  const STATUSES = ['todo', 'in-progress', 'done']

  const tasksCount = computed(() => tasks.value.length)

  const tasksByStatus = computed(() => {
    const grouped = {
      todo: [],
      'in-progress': [],
      done: []
    }
    tasks.value.forEach(task => {
      if (grouped[task.status]) {
        grouped[task.status].push(task)
      }
    })
    return grouped
  })

  const loadTasks = () => {
    try {
      const saved = localStorage.getItem('tasks')
      if (saved) {
        tasks.value = JSON.parse(saved)
      } else {
        fetchInitialTasks()
      }
    } catch (err) {
      console.error('Error loading tasks:', err)
      tasks.value = []
    }
  }

  const saveTasks = () => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks.value))
    } catch (err) {
      console.error('Error saving tasks:', err)
    }
  }

  const fetchInitialTasks = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=9')
      tasks.value = response.data.map((post, index) => ({
        id: post.id,
        title: post.title,
        description: post.body,
        status: index % 3 === 0 ? 'todo' : index % 3 === 1 ? 'in-progress' : 'done',
        createdAt: new Date().toISOString()
      }))
      saveTasks()
    } catch (err) {
      error.value = err.message
      console.error('Error fetching initial tasks:', err)
    } finally {
      loading.value = false
    }
  }

  const createTask = async (taskData) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
        title: taskData.title,
        body: taskData.description || taskData.title
      })

      const newTask = {
        id: response.data.id || Date.now(),
        title: taskData.title,
        description: taskData.description || '',
        status: taskData.status || 'todo',
        createdAt: new Date().toISOString()
      }

      tasks.value.unshift(newTask)
      saveTasks()
      return newTask
    } catch (err) {
      error.value = err.message
      console.error('Error creating task:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const updateTask = (id, taskData) => {
    try {
      const index = tasks.value.findIndex(t => t.id === id)
      if (index !== -1) {
        tasks.value[index] = {
          ...tasks.value[index],
          ...taskData,
          updatedAt: new Date().toISOString()
        }
        saveTasks()
        return tasks.value[index]
      }
      return null
    } catch (err) {
      error.value = err.message
      console.error('Error updating task:', err)
      throw err
    }
  }

  const updateTaskStatus = (taskId, newStatus) => {
    try {
      const task = tasks.value.find(t => t.id === taskId)
      if (task && STATUSES.includes(newStatus)) {
        task.status = newStatus
        task.updatedAt = new Date().toISOString()
        saveTasks()
        return task
      }
      return null
    } catch (err) {
      error.value = err.message
      console.error('Error updating task status:', err)
      throw err
    }
  }

  const deleteTask = (id) => {
    try {
      tasks.value = tasks.value.filter(t => t.id !== id)
      saveTasks()
      return true
    } catch (err) {
      error.value = err.message
      console.error('Error deleting task:', err)
      throw err
    }
  }

  loadTasks()

  return {
    tasks,
    loading,
    error,
    tasksCount,
    tasksByStatus,
    STATUSES,
    fetchInitialTasks,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
    loadTasks
  }
})

