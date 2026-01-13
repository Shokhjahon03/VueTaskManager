<template>
  <div class="task-board-page">
    <div class="container">
      <div class="page-header">
        <h1>Task Manager</h1>
        <button class="btn btn-primary" @click="showCreateModal = true">
          + Yangi Task Yaratish
        </button>
      </div>

      <div v-if="tasksStore.loading && !tasksStore.tasks.length" class="loading-container">
        <div class="spinner"></div>
        <p>Yuklanmoqda...</p>
      </div>

      <div v-if="tasksStore.error" class="error-message">
        {{ tasksStore.error }}
      </div>

      <div v-if="!tasksStore.loading || tasksStore.tasks.length" class="kanban-board">
        <div
          v-for="status in statusColumns"
          :key="status.key"
          class="kanban-column"
          :data-status="status.key"
        >
          <div class="column-header">
            <h2 class="column-title">{{ status.title }}</h2>
            <span class="column-count">{{ getTasksByStatus(status.key).length }}</span>
          </div>

          <draggable
            v-model="getTasksForColumn(status.key).value"
            :group="{ name: 'tasks', pull: true, put: true }"
            :animation="200"
            class="task-list"
            item-key="id"
            @end="(event) => onDragEnd(event, status.key)"
          >
            <template #item="{ element: task }">
              <div class="task-card" :data-task-id="task.id" @click="editTask(task)">
                <div class="task-card-header">
                  <span class="task-id">#{{ task.id }}</span>
                  <button
                    class="btn-delete-task"
                    @click.stop="confirmDelete(task)"
                    title="O'chirish"
                  >
                    ×
                  </button>
                </div>
                <h3 class="task-title">{{ task.title }}</h3>
                <p v-if="task.description" class="task-description">
                  {{ task.description.length > 100 ? task.description.substring(0, 100) + '...' : task.description }}
                </p>
                <div class="task-footer">
                  <span class="task-date">{{ formatDate(task.createdAt) }}</span>
                </div>
              </div>
            </template>
          </draggable>
        </div>
      </div>

      <button
        v-if="showScrollTop"
        @click="scrollToTop"
        class="scroll-to-top"
        title="Tepaga qaytish"
      >
        ↑
      </button>

      <div v-if="showCreateModal || editingTask" class="modal-overlay" @click.self="closeModal">
        <div class="modal-content">
          <div class="modal-header">
            <h2>{{ editingTask ? 'Taskni Tahrirlash' : 'Yangi Task Yaratish' }}</h2>
            <button class="btn-close" @click="closeModal">×</button>
          </div>
          <form @submit.prevent="saveTask" class="modal-body">
            <div class="form-group">
              <label for="title">Sarlavha</label>
              <input
                id="title"
                v-model="formData.title"
                type="text"
                required
                placeholder="Task sarlavhasini kiriting"
                class="form-input"
              />
            </div>
            <div class="form-group">
              <label for="description">Tavsif</label>
              <textarea
                id="description"
                v-model="formData.description"
                rows="6"
                placeholder="Task tavsifini kiriting"
                class="form-input"
              ></textarea>
            </div>
            <div class="form-group">
              <label for="status">Status</label>
              <select
                id="status"
                v-model="formData.status"
                class="form-input"
                required
              >
                <option value="todo">Todo</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" @click="closeModal">
                Bekor qilish
              </button>
              <button type="submit" class="btn btn-primary" :disabled="tasksStore.loading">
                {{ editingTask ? 'Saqlash' : 'Yaratish' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div v-if="taskToDelete" class="modal-overlay" @click.self="taskToDelete = null">
        <div class="modal-content modal-small">
          <div class="modal-header">
            <h2>Taskni o'chirish</h2>
            <button class="btn-close" @click="taskToDelete = null">×</button>
          </div>
          <div class="modal-body">
            <p>Rostdan ham "{{ taskToDelete.title }}" taskni o'chirmoqchimisiz?</p>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" @click="taskToDelete = null">
                Bekor qilish
              </button>
              <button type="button" class="btn btn-primary btn-delete-modal" @click="deleteTask">
                O'chirish
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, reactive, onUnmounted, computed, watch } from 'vue'
import { useTasksStore } from '../store/tasks'
import draggable from 'vuedraggable'

const tasksStore = useTasksStore()

const showCreateModal = ref(false)
const editingTask = ref(null)
const taskToDelete = ref(null)
const showScrollTop = ref(false)

const statusColumns = [
  { key: 'todo', title: 'Todo' },
  { key: 'in-progress', title: 'In Progress' },
  { key: 'done', title: 'Done' }
]

const formData = reactive({
  title: '',
  description: '',
  status: 'todo'
})

const todoTasks = ref([])
const inProgressTasks = ref([])
const doneTasks = ref([])

const syncTasks = () => {
  todoTasks.value = [...(tasksStore.tasksByStatus.todo || [])]
  inProgressTasks.value = [...(tasksStore.tasksByStatus['in-progress'] || [])]
  doneTasks.value = [...(tasksStore.tasksByStatus.done || [])]
}

watch(() => tasksStore.tasksByStatus, () => {
  syncTasks()
}, { deep: true })

const getTasksForColumn = (status) => {
  switch (status) {
    case 'todo':
      return todoTasks
    case 'in-progress':
      return inProgressTasks
    case 'done':
      return doneTasks
    default:
      return ref([])
  }
}

onMounted(() => {
  tasksStore.loadTasks()
  syncTasks()
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const handleScroll = () => {
  showScrollTop.value = window.scrollY > 300
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const getTasksByStatus = (status) => {
  return getTasksForColumn(status).value
}

const onDragEnd = (event) => {
  if (event.to) {
    const columnElement = event.to.closest('.kanban-column')
    if (columnElement) {
      const newStatus = columnElement.dataset.status
      if (event.newIndex !== undefined && event.newIndex >= 0) {
        const targetList = getTasksForColumn(newStatus).value
        if (targetList && targetList[event.newIndex]) {
          const task = targetList[event.newIndex]
          if (task && task.id && task.status !== newStatus) {
            tasksStore.updateTaskStatus(task.id, newStatus)
            setTimeout(() => syncTasks(), 100)
          }
        }
      }
    }
  }
}

const closeModal = () => {
  showCreateModal.value = false
  editingTask.value = null
  formData.title = ''
  formData.description = ''
  formData.status = 'todo'
}

const editTask = (task) => {
  editingTask.value = task
  formData.title = task.title
  formData.description = task.description || ''
  formData.status = task.status
  showCreateModal.value = false
}

const saveTask = async () => {
  try {
    if (editingTask.value) {
      tasksStore.updateTask(editingTask.value.id, formData)
    } else {
      await tasksStore.createTask(formData)
    }
    closeModal()
  } catch (error) {
    console.error('Error saving task:', error)
  }
}

const confirmDelete = (task) => {
  taskToDelete.value = task
}

const deleteTask = () => {
  if (!taskToDelete.value) return
  try {
    tasksStore.deleteTask(taskToDelete.value.id)
    taskToDelete.value = null
  } catch (error) {
    console.error('Error deleting task:', error)
  }
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('uz-UZ', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}
</script>

<style scoped>
.task-board-page {
  min-height: 100vh;
  background: white;
  padding: 40px 20px 60px;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 48px;
  flex-wrap: wrap;
  gap: 20px;
}

.page-header h1 {
  color: #000000;
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary {
  background: #000000;
  color: white;
}

.btn-primary:hover {
  background: #333333;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.btn-secondary {
  background: white;
  color: #000000;
  border: 2px solid #000000;
}

.btn-secondary:hover {
  background: #f3f4f6;
}

.btn-delete-modal {
  background: white;
  color: #000000;
  border: 2px solid #000000;
}

.btn-delete-modal:hover {
  background: #000000;
  color: white;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 20px;
  color: #000000;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(0, 0, 0, 0.2);
  border-top-color: #000000;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 20px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-message {
  background: #000000;
  color: white;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 24px;
  text-align: center;
}

.kanban-board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  align-items: start;
}

.kanban-column {
  background: white;
  border: 2px solid #000000;
  border-radius: 12px;
  padding: 20px;
  min-height: 500px;
  display: flex;
  flex-direction: column;
}

.kanban-column[data-status="todo"] {
  border-color: #dc2626;
}

.kanban-column[data-status="in-progress"] {
  border-color: #2563eb;
}

.kanban-column[data-status="done"] {
  border-color: #22c55e;
}

.column-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 2px solid #000000;
}

.column-title {
  color: #000000;
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0;
}

.column-count {
  background: #000000;
  color: white;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
  min-width: 32px;
  text-align: center;
}

.task-list {
  flex: 1;
  min-height: 200px;
}

.task-card {
  background: white;
  border: 2px solid #000000;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  cursor: grab;
  transition: all 0.2s ease;
  position: relative;
}

.task-card:active {
  cursor: grabbing;
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  border-color: #333333;
}

.task-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.task-id {
  color: #000000;
  font-size: 0.75rem;
  font-weight: 600;
  opacity: 0.7;
}

.btn-delete-task {
  background: transparent;
  border: none;
  color: #000000;
  font-size: 1.5rem;
  cursor: pointer;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.2s ease;
  padding: 0;
  line-height: 1;
}

.btn-delete-task:hover {
  background: #000000;
  color: white;
}

.task-title {
  color: #000000;
  font-size: 1.125rem;
  font-weight: 700;
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.task-description {
  color: #000000;
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 0 0 12px 0;
  opacity: 0.8;
}

.task-footer {
  padding-top: 12px;
  border-top: 1px solid rgba(0, 0, 0, 0.2);
}

.task-date {
  font-size: 0.75rem;
  color: #000000;
  opacity: 0.6;
}

.scroll-to-top {
  position: fixed;
  bottom: 32px;
  right: 32px;
  width: 56px;
  height: 56px;
  background: #000000;
  color: white;
  border: none;
  border-radius: 50%;
  font-size: 1.5rem;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  transition: all 0.3s ease;
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
}

.scroll-to-top:hover {
  background: #333333;
  transform: translateY(-4px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.5);
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: white;
  border: 2px solid #000000;
  border-radius: 16px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.modal-small {
  max-width: 400px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #000000;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
  color: #000000;
  font-weight: 700;
}

.btn-close {
  background: white;
  border: 2px solid #000000;
  color: #000000;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  transition: all 0.2s ease;
  line-height: 1;
}

.btn-close:hover {
  background: #000000;
  color: white;
}

.modal-body {
  padding: 24px;
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #000000;
  font-size: 0.95rem;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #000000;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  font-family: inherit;
  color: #000000;
  background: white;
}

.form-input::placeholder {
  color: rgba(0, 0, 0, 0.5);
}

.form-input:focus {
  outline: none;
  border-color: #333333;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
}

textarea.form-input {
  resize: vertical;
  min-height: 120px;
}

select.form-input {
  cursor: pointer;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 32px;
}

.modal-body p {
  color: #000000;
  line-height: 1.6;
  margin-bottom: 24px;
}

@media (max-width: 1024px) {
  .kanban-board {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .task-board-page {
    padding: 100px 20px 60px;
  }

  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .page-header h1 {
    font-size: 2rem;
  }

  .scroll-to-top {
    bottom: 24px;
    right: 24px;
    width: 48px;
    height: 48px;
    font-size: 1.25rem;
  }

  .modal-content {
    margin: 20px;
  }
}
</style>

