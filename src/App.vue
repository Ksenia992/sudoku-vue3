<template>
  <div class="app">
    <h1>Let's play Sudoku!</h1>
    <Grid />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Grid from '@/components/Grid.vue';

export default defineComponent({
  name: 'App',
  components: { Grid },
});
</script>
