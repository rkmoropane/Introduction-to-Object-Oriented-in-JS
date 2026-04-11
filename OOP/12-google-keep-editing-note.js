class Note {
  constructor(id, title, text) {
    this.id = id;
    this.title = title;
    this.text = text;
  }
}

class App {
  constructor() {
    this.notes = [];
  }

  addNote({ title, text }) {
    const id = Date.now();
    const newNote = new Note(id, title, text);
    this.notes = [...this.notes, newNote];
  }

  editNote(id, {title, text}) {
    this.notes.map(note => {
        if(note.id === id) {
            note.title = title;
            note.text = text;
        }
    })
  }
}

const note1 = {
  title: "Test note",
  text: "text",
};
const updatedNote = {
  title: "updated Test note",
  text: "updated text",
};
const app = new App();
app.addNote(note1);
console.log("Before editing: ", app.notes);

const oldId = app.notes[0].id;
// console.log(oldId);
// app.editNote(oldId, updatedNote);
setTimeout(() => {
  app.editNote(oldId, updatedNote);
  console.log("after editing", app.notes);
}, 1000);
