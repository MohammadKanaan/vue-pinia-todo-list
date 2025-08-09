<style src="./index.style.css"></style>
<script src="./index.script.js"></script>

<template>
    <li class="note-item">
        <input type="checkbox" :value="note.completed" @change="notesStore.toggleComplete(note.id)" />

        <input v-if="editOpen" class="edit-input" type="text" :value="editedText" @keyup.enter="edit"
            @input="e => editedText = e.target.value">
        <span v-else :class="{ 'note-text': true, 'strikethrough': note.completed }">{{ note.text }}</span>

        <button class="icon-btn delete-btn" @click="notesStore.deleteNote(note.id)" title="Delete">
            <svg width="18" height="18" fill="none" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="9" stroke="#e53935" stroke-width="2" />
                <path d="M7 7l6 6M13 7l-6 6" stroke="#e53935" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <button v-if="!editOpen" class="icon-btn edit-btn" @click="editOpen = true" title="Edit">
            <svg width="18" height="18" fill="none" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="9" stroke="#1976d2" stroke-width="2" />
                <path
                    d="M13.5 6.5a1.2 1.2 0 0 1 0 1.7l-5.5 5.5a0.6 0.6 0 0 1-.267.158l-2.2 0.55a0.3 0.3 0 0 1-.364-.364l0.55-2.2a0.6 0.6 0 0 1 .158-.267l5.5-5.5a1.2 1.2 0 0 1 1.7 0zm-6.57 6.57l5.5-5.5a0.6 0.6 0 1 0-.85-.85l-5.5 5.5-0.39 1.56 1.56-0.39z"
                    stroke="#1976d2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </button>
        <button v-else class="icon-btn confirm-btn" @click="edit" title="Confirm">
            <svg width="18" height="18" fill="none" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="9" stroke="#43a047" stroke-width="2" />
                <path d="M6 10l3 3 5-5" stroke="#43a047" stroke-width="2" stroke-linecap="round"
                    stroke-linejoin="round" />
            </svg>
        </button>
    </li>
</template>
