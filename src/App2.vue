<template>
  <h1>Hi</h1>
  <p>{{ name }}</p>
  <p>{{ age }}</p>

</template>

<script setup>
import { ref } from 'vue';

const name = ref("Vivek")
const age = ref(21)
</script>
<!-- 
<script>
export default{
  data(){
    return{
      name: "Vivek",
      age: 21,
      Company: "Mehery"
    }
   
  },methods:{
    showCompany(){
      
    }
  }
}
</script> -->