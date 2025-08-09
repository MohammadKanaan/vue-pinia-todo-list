import { defineStore } from 'pinia'

export const useNotesStore = defineStore('notes', {
  state: () => ({
    notes: []
  }),
  actions: {
    addNote(note) {
      this.notes.push(note)
      console.log(note, this.notes)
    },
    removeNote(noteId) {
      this.notes = this.notes.filter(note => note.id !== noteId)
    },
    editNote(noteId, updatedText) {
      const index = this.notes.findIndex(note => note.id === noteId)
      if (index !== -1) {
        const note = this.notes[index]
        note.text = updatedText
      }
    },
    toggleComplete(noteId) {
      const index = this.notes.findIndex(note => note.id === noteId)
      if (index !== -1) {
        const note = this.notes[index]
        note.completed = !note.completed
      }
    }
  }
})
