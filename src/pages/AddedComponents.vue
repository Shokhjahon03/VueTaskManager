<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import Usercards from '../components/test/Usercards.vue'

const users = ref([])

const funcGetData = async () => {
    const res = await axios.get("http://localhost:3000/users")
    users.value = res.data.data
}

onMounted(() => {
    funcGetData()
})

const removeUser = (id) => {
    users.value = users.value.filter(u => u.id !== id)
}
</script>



<template>
    <div class="container">
        <TransitionGroup name="list" tag="div" class="userlist">
            <div class="cards" v-for="user in users" :key="user.id" @click="removeUser(user.id)">
                <p class="name">{{ user.name }}</p>
                <p class="age">Age: {{ user.age }}</p>
            </div>
        </TransitionGroup>
        <Usercards v-for="value in users" :key="value.id" :id="value.id" />
    </div>
</template>


<style computed>
.userlist {
    width: 100%;
    margin: 30px 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.cards {
    border: 1px solid #ccc;
    padding: 14px;
    border-radius: 12px;
    cursor: pointer;
    background: white;
    transition: background 0.2s, color 0.2s;
}

.cards:hover {
    background: #222;
    color: white;
}

.list-enter-from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
}

.list-enter-to {
    opacity: 1;
    transform: translateY(0) scale(1);
}

.list-enter-active {
    transition: all 0.35s ease;
}

.list-leave-from {
    opacity: 1;
    transform: translateX(0);
}

.list-leave-to {
    opacity: 0;
    transform: translateX(40px);
}

.list-leave-active {
    transition: all 0.3s ease;
    position: absolute;
}

.list-move {
    transition: transform 0.35s ease;
}
</style>
