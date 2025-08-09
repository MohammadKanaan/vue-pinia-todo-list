import NoteItem from './components/note-item/index.vue'
import InputForm from './components/input-form/index.vue'
import { useNotesStore } from './stores/notes'
import {mapStores} from 'pinia'

export default {
  components: {
    NoteItem,
    InputForm
  },
  computed: {
    ...mapStores(useNotesStore)
  }
}
