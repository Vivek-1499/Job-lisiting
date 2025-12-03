<template>
  <!-- <h1>
    {{ message }}
  </h1>
  <p v-if="status === 'active'"> User is Active</p>
  <p v-else-if="status === 'pending'"> Find the User</p>
  <p v-else> User is here</p>
  <ul>
    <li v-for="(task, index) in tasks" :key="key">
      <span> {{ task }} </span> <button @click="removeTask(index)">delete</button>
    </li>
  </ul>
  <a v-bind:href="link">Google</a>
  <a :href="link">Google</a>
  <button v-on:click="toggleStatus">Click Me</button>
  <button @click="toggleStatus">Click</button>

  <form @submit.prevent="addTask">  // .prevent used as e.prevent.default()
    <label for="newTask">Add the task</label>
    <input type="text" name="newTask" id="newTask" v-model="newTask">

    <button type="submit">Submit</button>
  </form> -->

  <p v-if="model ==='active'">Hello</p>
  <p v-else-if="model ==='inactive'">Bye</p> 
  <p v-else> Where</p>

  <h3>Tasks</h3>
  <ul>
    <li v-for="task in tasks" :key="task">{{ task }}</li>
  </ul>

</template>

<script setup>

// compositional API short way use setup dierctly in script
//Note: for the short way only use the setup in script else remove it
import { ref, onMounted } from 'vue';

const message = ref('hola amigo')
let status = ref('pending')
let tasks = ref(['one', 'two', 'three'])
const link = ref('https://google.com')
const newTask = ref('')

const model = ref("active")

const toggleStatus = () => {
  if (status.value === 'pending') {
    status.value = 'active';
  } else if (status.value === 'active') {
    status.value = 'inactive';
  } else {
    status.value = 'pending'
  }
}

const addTask = () => {
  if (newTask.value.trim() !== "") {
    tasks.value.push(newTask.value)

    newTask.value = ''
  }
}

const removeTask = (idx) => {
  tasks.value.splice(idx, 1)
}

onMounted(async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos')
    const data = await response.json()
    tasks.value = data.map((task) => task.title)
  } catch (error) {
    console.log(error)
  }
})

//Compostion API Long form
// import {ref} from 'vue';
// export default {
//   setup() {
//     const message = ref('hola amigo')
//     let status = ref('pending')
//     let tasks = ref(['one', 'two', 'three'])
//     const link = ref('https://google.com')

//     const toggleStatus = () =>{
//       if(status.value === 'pending'){
//         status.value = 'active';
//       }else if(status.value === 'active'){
//         status.value = 'inactive';
//       }else{
//         status.value = 'pending'
//       }
//     }

//     return{
//       message,
//       status,
//       tasks,
//       link,
//       toggleStatus,
//     }
//   }
// }


// Options API
// export default {

//   data() {
//     return {
//       message: "hola amigo",
//       status: 'pending',
//       tasks: ["one", "two", "three"],
//       link: 'https://google.com'
//     }
//   },
//   methods:{
//     toggleStatus(){
//       if(this.status === 'pending'){
//         this.status = 'active';
//       }else if(this.status === 'active'){
//         this.status = 'inactive';
//       }else{
//         this.status = 'pending'
//       }
//     }
//   }
// }
</script>