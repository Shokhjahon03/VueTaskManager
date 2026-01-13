<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <h2 class="sidebar-logo">Task Manager</h2>
    </div>

    <nav class="sidebar-nav">
      <router-link to="/tasks" class="sidebar-link" active-class="active">
        <span class="sidebar-icon">📋</span>
        <span>Tasklar bilan ishlash</span>
      </router-link>
    </nav>

    <div class="sidebar-section">
      <h3 class="sidebar-section-title">Bajarilgan ishlar</h3>
      <div class="completed-tasks">
        <div v-if="completedTasks.length === 0" class="no-tasks">
          <p>Hali bajarilgan ish yo'q</p>
        </div>
        <div
          v-for="task in completedTasks"
          :key="task.id"
          class="completed-task-item"
          @click="goToTask(task.id)"
        >
          <div class="task-check">✓</div>
          <div class="task-info">
            <p class="task-title">{{ task.title }}</p>
            <span class="task-date">{{ formatDate(task.updatedAt || task.createdAt) }}</span>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTasksStore } from '../../store/tasks'

const router = useRouter()
const tasksStore = useTasksStore()

const completedTasks = computed(() => {
  return tasksStore.tasksByStatus.done || []
})

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('uz-UZ', {
    day: 'numeric',
    month: 'short'
  })
}

const goToTask = (taskId) => {
  router.push('/tasks')
  setTimeout(() => {
    const taskElement = document.querySelector(`[data-task-id="${taskId}"]`)
    if (taskElement) {
      taskElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, 100)
}
</script>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  width: 280px;
  background: white;
  border-right: 2px solid #000000;
  display: flex;
  flex-direction: column;
  z-index: 100;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
}

.sidebar-header {
  padding: 24px 20px;
  border-bottom: 2px solid #000000;
}

.sidebar-logo {
  color: #000000;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
}

.sidebar-nav {
  padding: 20px 0;
  flex: 1;
  overflow-y: auto;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  color: #000000;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  border-left: 3px solid transparent;
}

.sidebar-link:hover {
  background: rgba(0, 0, 0, 0.1);
  border-left-color: #000000;
}

.sidebar-link.active {
  background: #000000;
  color: white;
  border-left-color: #333333;
}

.sidebar-icon {
  font-size: 1.25rem;
}

.sidebar-section {
  padding: 20px;
  border-top: 2px solid #000000;
  border-bottom: 2px solid #000000;
  max-height: 400px;
  overflow-y: auto;
}

.sidebar-section-title {
  color: #000000;
  font-size: 1rem;
  font-weight: 700;
  margin: 0 0 16px 0;
}

.completed-tasks {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.no-tasks {
  text-align: center;
  padding: 20px;
  color: rgba(0, 0, 0, 0.6);
  font-size: 0.9rem;
}

.completed-task-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  background: rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.completed-task-item:hover {
  background: rgba(0, 0, 0, 0.1);
  border-color: #000000;
  transform: translateX(4px);
}

.task-check {
  width: 24px;
  height: 24px;
  background: #000000;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  font-weight: bold;
  flex-shrink: 0;
}

.task-info {
  flex: 1;
  min-width: 0;
}

.task-title {
  color: #000000;
  font-size: 0.875rem;
  font-weight: 600;
  margin: 0 0 4px 0;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.task-date {
  color: rgba(0, 0, 0, 0.6);
  font-size: 0.75rem;
}

@media (max-width: 768px) {
  .sidebar {
    width: 100%;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .sidebar.open {
    transform: translateX(0);
  }
}
</style>

