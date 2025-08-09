<style src="./App.style.css"></style>
<script src="./App.script.js"></script>

<template>
  <div class="app-container">
    <InputForm />
    <ul class="notes-list">
      <NoteItem v-for="(note) in notesStore.notes" :key="note.id" :note />
    </ul>
  </div>
</template>