<template>
  <div class="posts-list-page">
    <div class="container">
      <div class="page-header">
        <h1>Posts CRUD</h1>
        <button class="btn btn-primary" @click="showCreateModal = true">
          + Yangi Post Yaratish
        </button>
      </div>

      <div v-if="postsStore.loading && !postsStore.posts.length" class="loading-container">
        <div class="spinner"></div>
        <p>Yuklanmoqda...</p>
      </div>

      <div v-if="postsStore.error" class="error-message">
        {{ postsStore.error }}
      </div>

      <div v-if="!postsStore.loading || postsStore.posts.length" class="posts-grid">
        <div
          v-for="post in postsStore.posts"
          :key="post.id"
          class="post-card"
        >
          <div class="post-card-header">
            <div class="post-number">{{ post.id }}</div>
            <div class="post-actions">
              <button class="btn-action" @click="editPost(post)" title="Tahrirlash">
                <span class="icon">✏️</span>
              </button>
              <button class="btn-action btn-delete" @click="confirmDelete(post)" title="O'chirish">
                <span class="icon">🗑️</span>
              </button>
            </div>
          </div>
          <h3 class="post-title">{{ post.title }}</h3>
          <p class="post-body">{{ post.body }}</p>
          <div class="post-footer">
            <span class="post-user">User ID: {{ post.userId }}</span>
          </div>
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

      <div v-if="showCreateModal || editingPost" class="modal-overlay" @click.self="closeModal">
        <div class="modal-content">
          <div class="modal-header">
            <h2>{{ editingPost ? 'Postni Tahrirlash' : 'Yangi Post Yaratish' }}</h2>
            <button class="btn-close" @click="closeModal">×</button>
          </div>
          <form @submit.prevent="savePost" class="modal-body">
            <div class="form-group">
              <label for="title">Sarlavha</label>
              <input
                id="title"
                v-model="formData.title"
                type="text"
                required
                placeholder="Post sarlavhasini kiriting"
                class="form-input"
              />
            </div>
            <div class="form-group">
              <label for="body">Mazmuni</label>
              <textarea
                id="body"
                v-model="formData.body"
                required
                rows="6"
                placeholder="Post mazmunini kiriting"
                class="form-input"
              ></textarea>
            </div>
            <div class="form-group">
              <label for="userId">User ID</label>
              <input
                id="userId"
                v-model.number="formData.userId"
                type="number"
                min="1"
                required
                class="form-input"
              />
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" @click="closeModal">
                Bekor qilish
              </button>
              <button type="submit" class="btn btn-primary" :disabled="postsStore.loading">
                {{ editingPost ? 'Saqlash' : 'Yaratish' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div v-if="postToDelete" class="modal-overlay" @click.self="postToDelete = null">
        <div class="modal-content modal-small">
          <div class="modal-header">
            <h2>Postni o'chirish</h2>
            <button class="btn-close" @click="postToDelete = null">×</button>
          </div>
          <div class="modal-body">
            <p>Rostdan ham "{{ postToDelete.title }}" postni o'chirmoqchimisiz?</p>
            <div class="modal-actions">
              <button type="button" class="btn btn-secondary" @click="postToDelete = null">
                Bekor qilish
              </button>
              <button type="button" class="btn btn-primary btn-delete-modal" @click="deletePost" :disabled="postsStore.loading">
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
import { onMounted, ref, reactive, onUnmounted } from 'vue'
import { usePostsStore } from '../store/posts'

const postsStore = usePostsStore()

const showCreateModal = ref(false)
const editingPost = ref(null)
const postToDelete = ref(null)
const showScrollTop = ref(false)

const formData = reactive({
  title: '',
  body: '',
  userId: 1
})

onMounted(() => {
  postsStore.fetchPosts()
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

const closeModal = () => {
  showCreateModal.value = false
  editingPost.value = null
  formData.title = ''
  formData.body = ''
  formData.userId = 1
}

const editPost = (post) => {
  editingPost.value = post
  formData.title = post.title
  formData.body = post.body
  formData.userId = post.userId
  showCreateModal.value = false
}

const savePost = async () => {
  try {
    if (editingPost.value) {
      await postsStore.updatePost(editingPost.value.id, formData)
    } else {
      await postsStore.createPost(formData)
    }
    closeModal()
  } catch (error) {
    console.error('Error saving post:', error)
  }
}

const confirmDelete = (post) => {
  postToDelete.value = post
}

const deletePost = async () => {
  if (!postToDelete.value) return
  try {
    await postsStore.deletePost(postToDelete.value.id)
    postToDelete.value = null
  } catch (error) {
    console.error('Error deleting post:', error)
  }
}
</script>

<style scoped>
.posts-list-page {
  min-height: 100vh;
  background: white;
  padding: 120px 20px 60px;
}

.container {
  max-width: 1200px;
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

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 32px;
}

.post-card {
  background: white;
  border: 2px solid #000000;
  border-radius: 16px;
  padding: 28px;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.post-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: #000000;
}

.post-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
  border-color: #333333;
}

.post-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.post-number {
  width: 48px;
  height: 48px;
  background: #000000;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.125rem;
  flex-shrink: 0;
}

.post-actions {
  display: flex;
  gap: 8px;
}

.btn-action {
  width: 36px;
  height: 36px;
  background: white;
  border: 2px solid #000000;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  padding: 0;
}

.btn-action .icon {
  font-size: 1rem;
  line-height: 1;
}

.btn-action:hover {
  background: #000000;
  transform: scale(1.1);
}

.btn-action:hover .icon {
  filter: brightness(0) invert(1);
}

.btn-delete:hover {
  border-color: #000000;
}

.post-title {
  font-size: 1.375rem;
  font-weight: 700;
  color: #000000;
  margin: 0 0 16px 0;
  line-height: 1.4;
  flex: 1;
}

.post-body {
  color: #000000;
  line-height: 1.7;
  margin-bottom: 20px;
  flex: 1;
  opacity: 0.8;
}

.post-footer {
  padding-top: 16px;
  border-top: 1px solid rgba(0, 0, 0, 0.2);
  margin-top: auto;
}

.post-user {
  font-size: 0.875rem;
  color: #000000;
  font-weight: 600;
  opacity: 0.7;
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

@media (max-width: 768px) {
  .posts-list-page {
    padding: 100px 20px 60px;
  }

  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .page-header h1 {
    font-size: 2rem;
  }

  .posts-grid {
    grid-template-columns: 1fr;
    gap: 24px;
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
