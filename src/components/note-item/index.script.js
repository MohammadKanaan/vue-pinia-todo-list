import { useNotesStore } from "../../stores/notes"
import {mapStores} from 'pinia'

export default {
    name: 'NoteItem',
    props: {
        note: {
            type: String,
            required: true
        }
    },
    data() {
        return {
            editOpen: false,
            editedText: ''
        }
    },
    created() {
        this.editedText = this.note.text
    },
    methods: {
        edit() {
            this.notesStore.editNote(this.note.id, this.editedText)
            this.editOpen = false
        }
    },
    computed: {
        ...mapStores(useNotesStore)
    },
}
