<script setup>
import { ref } from 'vue';
let quantity = ref(1)
let price = 2499;
function increase(){
  quantity.value += 1
}
function decrease(){
  if(quantity.value > 1){
    quantity.value -= 1
  }
}
function reset(){
  quantity.value = 1
}
</script>

<template>
  <main class = "shop">
    <h1>Vue shop</h1>
    <article class = "product-card">
      <img src = "./assets/1.jpg" class = "product-image" alt = "Навушники">
      <h2>Бездротові навушники</h2>
      <p class = "description">Bluetooth 5.3, до 40 годин роботи</p>
      <p class = "price">2499 грн.</p>
      <div class = "quantity">
        <span>Кількість</span>
        <button type = "button" @click = 'decrease'>-</button>
        <span class = "number">{{ quantity }}</span>
        <button type = "button" @click = 'increase'>+</button>
      </div>
      <p class = "total">Загальна вартість: {{ price * quantity }} грн.</p>
      <button type = "button" class = "reset" @click = 'reset'>Скинути кількість</button>
    </article>
  </main>
</template>

<style scoped>
*{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
body{
  background: #ac99ed;
  color: #040747;
}
.shop{
  max-width: 420px;
  margin: 40px 0;
  padding: 0 20px;
}
h1{
  text-align: center;
  color: #033915;
}
.product-card{
  padding: 20px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 2px 2px 5px #232323;
}
h2{
  font-size: 12px;
  margin: 20px 0 10px 0;
}
.description{
  color: #3d4173;
}
.price{
  font-size: 25px;
  font-weight: bold;
}
.quantity{
  display: flex;
  align-items: center;
  gap: 12px;
}
.quantity span:first-child{
  margin-right: auto;
}
button{
  border: 0;
  border-radius: 10px;
  padding: 10px 15px;
  background-color: #0a4005;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
}
button:hover{
  background-color: #043e11;
}
.number{
  min-width: 25px;
  text-align: center;
  font-weight: bold;
}
.total{
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #d2e6d7;
  font-weight: bold;
  color: #186316;
}
.reset{
  width: 100%;
  background: #3d4173;
}
.product-image{
  width: 100%;
  height: 220px;
  object-fit: contain;
  border-radius: 15px;
}
</style>
