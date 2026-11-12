<script setup>
defineProps({
  appName: String,
  total: Number,
});
</script>

<template>
  <header>
    <h1>{{ appName }}</h1>
    <p>Discover upcoming theatre auditions in Greater Cincinnati.</p>
    <p class="count">{{ total }} audition listings available</p>
  </header>
</template>

<style scoped>
header {
  margin-bottom: 1.5rem;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 0.4rem;
}

header p {
  margin: 0.25rem 0;
  color: var(--muted);
}

.count {
  font-weight: 600;
}
</style>
