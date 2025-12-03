<script setup>
import {defineProps} from 'vue'

defineProps({
  bg:{
    type: String,
    default: 'bg-gray-100'
  }
})
</script>

<template>
  <div :class="`${bg} p-6 rounded-lg shadow-md hover:scale-101 `">
    <slot></slot> <!-- Similar to {{ children }} prop in React--> 
  </div>
</template>