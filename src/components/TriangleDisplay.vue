<template>
<div>
<h2>Triangle Display</h2>
<canvas ref="canvasRef" width="800" height="800" style="border:1px solid #000;"></canvas>
</div>
</template>


<script setup lang="ts">
import { onMounted, ref } from 'vue';


const canvasRef = ref<HTMLCanvasElement | null>(null);


const toDegrees = (rad: number) => rad * 180 / Math.PI;


const drawTriangle = () => {
const canvas = canvasRef.value;
if (!canvas) return;
const ctx = canvas.getContext('2d');
if (!ctx) return;


const points = JSON.parse(localStorage.getItem('trianglePoints') || '[]');
if (points.length !== 3) return;


ctx.clearRect(0, 0, 800, 800);


ctx.beginPath();
ctx.moveTo(points[0].x, points[0].y);
ctx.lineTo(points[1].x, points[1].y);
ctx.lineTo(points[2].x, points[2].y);
ctx.closePath();
ctx.stroke();


const dist = (a: any, b: any) => Math.hypot(a.x - b.x, a.y - b.y);
const A = points[0], B = points[1], C = points[2];
const a = dist(B, C), b = dist(A, C), c = dist(A, B);


const angleA = Math.acos((b*b + c*c - a*a) / (2*b*c));
const angleB = Math.acos((a*a + c*c - b*b) / (2*a*c));
const angleC = Math.PI - angleA - angleB;
const angles = [angleA, angleB, angleC];



[A, B, C].forEach((p, i) => {
ctx.beginPath();
ctx.arc(p.x, p.y, 20, 0, 0.5);
ctx.stroke();
ctx.fillText(toDegrees(angles[i]).toFixed(2) + '°', p.x + 10, p.y - 10);
});
};


onMounted(drawTriangle);
</script>


<style scoped>
canvas {
margin-top: 1rem;
}
</style>