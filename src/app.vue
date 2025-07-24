<script setup lang="ts">
import {onMounted} from 'vue'
import { RouterLink, RouterView } from 'vue-router'
onMounted(() => {
  // document.documentElement.setAttribute("theme-mode", "dark");
})
</script>

<template>
  <div id="app">
    <nav>
      <RouterLink to="/split-panel">SplitPanel 演示</RouterLink>
      <RouterLink to="/page-header">PageHeader 演示</RouterLink>
      <RouterLink to="/setting">Setting 演示</RouterLink>
      <RouterLink to="/context-menu">ContextMenu 演示</RouterLink>
    </nav>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

nav {
  padding: 30px;
  background: #f5f5f5;
  border-bottom: 1px solid #ddd;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
  text-decoration: none;
  margin-right: 20px;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

nav a:hover {
  background-color: #e0e0e0;
}

nav a.router-link-exact-active {
  color: #42b983;
  background-color: #e8f5e8;
}

main {
  padding: 0;
}
</style>
