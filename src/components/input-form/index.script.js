import { mapStores } from 'pinia'
import { useNotesStore } from '../../stores/notes'

export default {
    name: 'InputForm',
    computed: {
    ...mapStores(useNotesStore)
    },
    data() {
        return {
            textInput: ''
        }
    },
    methods: {
        addNote () {
            this.notesStore.addNote({
                text: this.textInput,
                id: Math.random(10000),
                completed: false
            })
            this.textInput = ''
        }
    }
}
