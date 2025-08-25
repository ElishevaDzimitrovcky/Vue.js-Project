<template>
<div class="input-page">
<h1>Enter Triangle Points</h1>
<div v-for="(point, i) in points" :key="i">
<input v-model.number="points[i].x" placeholder="X" type="number" />
<input v-model.number="points[i].y" placeholder="Y" type="number" />
</div>
<button @click="goToTriangle">Show Triangle</button>
</div>
</template>


<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';


const router = useRouter();
const points = ref([{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 50, y: 80 }]);


const goToTriangle = () => {
localStorage.setItem('trianglePoints', JSON.stringify(points.value));
router.push('/triangle');
};
</script>


<style scoped>
.input-page {
padding: 2rem;
}
input {
margin: 0.5rem;
}
</style>