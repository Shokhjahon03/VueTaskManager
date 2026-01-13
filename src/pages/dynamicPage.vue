<script setup>
import { ref } from 'vue';

const { id } = defineProps({
    id: String
})
const color = ref(false)
</script>

<template>
    <p>Users</p>
    <p>User ID = {{ id }}</p>
    <button @click="color = !color" :class="{ dark: color, tong: !color }">
        clik
    </button>
</template>
<style>
.dark {
    background-color: black;
}

.tong {
    background-color: aqua;
}
</style>