"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    _password;
    _age;
    phone;
    notebooks = [];
    constructor(id, name, email, _password, phone, _age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this._password = _password;
        this.phone = phone;
        this._age = _age;
    }
    set age(value) {
        if (value >= 18 && value <= 120) {
            this._age = value;
        }
        else {
            throw new Error("Invalid age");
        }
    }
    get age() {
        return this._age;
    }
    get password() {
        return this._password;
    }
    set password(value) {
        this._password = value;
    }
    displayInfo() {
        return this;
    }
    addNotebook(notebook) {
        this.notebooks.push(notebook);
    }
    removeNotebook(notebook) {
        this.notebooks = this.notebooks.filter(nb => nb !== notebook);
    }
}
const user1 = new User(1, "Anas", "anas@mail.com", "123456", "0100000000", 25);
console.log(user1.displayInfo());
class Admin extends User {
    constructor(id, name, email, password, phone, _age) {
        super(id, name, email, password, phone, _age);
        ;
    }
    manageNotes() {
        return "manage notes";
    }
}
const admin1 = new Admin(1, "Anas", "anas@mail.com", "123456", "0100000000", 25);
console.log(admin1);
console.log(admin1.manageNotes());
class Note {
    id;
    title;
    content;
    userId;
    constructor(id, title, content, userId) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }
    preview() {
        return this.content;
    }
}
const note1 = new Note(1, "test", "test", user1);
const note2 = new Note(2, "test2", "test2", user1);
console.log({ note1 });
class NoteBook {
    notes = [];
    constructor() {
    }
    addNote(value) {
        this.notes.push(value);
        return this.notes;
    }
    removeNote(id) {
        this.notes = this.notes.filter(note => note.id !== id);
        return this.notes;
    }
}
const noteBook = new NoteBook();
console.log(noteBook.addNote(note1));
console.log(noteBook.addNote(note2));
console.log(noteBook.removeNote(note2.id));
user1.addNotebook(noteBook);
user1.addNotebook(noteBook);
console.log(user1.notebooks);
const note3 = new Note(3, "test3", "test3", user1);
console.log(note3.userId.id);
class Storage {
    data = [];
    constructor() {
    }
    addItem(item) {
        this.data.push(item);
    }
    removeItem(item) {
        this.data = this.data.filter(i => i !== item);
    }
    getItems() {
        return this.data;
    }
}
const userStorage = new Storage();
userStorage.addItem(user1);
console.log(userStorage.getItems());
const noteStorage = new Storage();
noteStorage.addItem(note1);
console.log(noteStorage.getItems());
