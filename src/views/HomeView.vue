<script setup>
import Hero from '@/components/Hero.vue';
import HomeCards from '@/components/HomeCards.vue';
import JobListings from '@/components/JobListings.vue';

</script>

<template>
  <Hero title="Let's get started " subtitle="Keep it up"/>
  <HomeCards/>
  <JobListings :limit="3" :showButton="true"/>
</template>