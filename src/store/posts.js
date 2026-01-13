import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const usePostsStore = defineStore('posts', () => {
  const posts = ref([])
  const loading = ref(false)
  const error = ref(null)

  const postsCount = computed(() => posts.value.length)

  const fetchPosts = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
      posts.value = response.data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching posts:', err)
    } finally {
      loading.value = false
    }
  }

  const fetchPost = async (id) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching post:', err)
      return null
    } finally {
      loading.value = false
    }
  }

  const createPost = async (postData) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
        title: postData.title,
        body: postData.body,
        userId: postData.userId || 1
      })
      posts.value.unshift(response.data)
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Error creating post:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const updatePost = async (id, postData) => {
    loading.value = true
    error.value = null
    try {
      const response = await axios.put(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        id: id,
        title: postData.title,
        body: postData.body,
        userId: postData.userId || 1
      })
      const index = posts.value.findIndex(p => p.id === id)
      if (index !== -1) {
        posts.value[index] = response.data
      }
      return response.data
    } catch (err) {
      error.value = err.message
      console.error('Error updating post:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  const deletePost = async (id) => {
    loading.value = true
    error.value = null
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`)
      posts.value = posts.value.filter(p => p.id !== id)
      return true
    } catch (err) {
      error.value = err.message
      console.error('Error deleting post:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    posts,
    loading,
    error,
    postsCount,
    fetchPosts,
    fetchPost,
    createPost,
    updatePost,
    deletePost
  }
})


