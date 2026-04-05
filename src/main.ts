// 1. Base Class – User
// 5. Aggregation – User and Notebook (1 Mark)

class User {

    public id: number;
    public name: string;
    public email: string;
    private _password: string;
    private _age: number;
    protected phone: string;
    public notebooks: NoteBook[] = [];  // <-- Aggregation

    constructor(
        id: number,
        name: string,
        email: string,
        _password: string,
        phone: string,
        _age: number
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this._password = _password;
        this.phone = phone;
        this._age = _age;
    }

    set age (value: number) {
        if (value >= 18 && value <= 120) {
            this._age = value;
        }else {
            throw new Error("Invalid age");
        }
    }

    get age(){
        return this._age
    }

    public get password(): string {
        return this._password;
    }
    public set password(value: string) {
        this._password = value;
    }

    public  displayInfo() {
       return this
    }

    public addNotebook(notebook: NoteBook) {
    this.notebooks.push(notebook);
    }

    public removeNotebook(notebook: NoteBook) {
        this.notebooks = this.notebooks.filter(nb => nb !== notebook);
    }

}

const user1 = new User(1, "Anas", "anas@mail.com", "123456", "0100000000", 25);
// console.log({user1});
console.log(user1.displayInfo());


// ////////////////////////////////////////////////////////////////////////////////////////////////////////

// 2. Inheritance – Admin User (1 Mark)

class Admin extends User {

    constructor(id: number,
        name: string,
        email: string,
        password: string,
        phone: string,
        _age: number
    ) {
        super(id, name, email, password, phone, _age);;
    }

    public manageNotes():string{
        return"manage notes"
    }
}

const admin1 = new Admin(1, "Anas", "anas@mail.com", "123456", "0100000000", 25)
console.log(admin1);
console.log(admin1.manageNotes());

////////////////////////////////////////////////////////////////////////////////////////////////

// 3. Class - Note (1 Mark)
// 6.Association – Note and User (1 Mark)

class Note {

    public id :number ;
    public title:string;
    public content:string;
    public userId :User 

    constructor(id:number , title : string , content:string , userId: User){
         this.id =id ;
         this.title =title ;
         this.content =content ;
         this.userId =userId ;
    }

    public preview():string{
        return this.content
    }
}

const note1 = new Note(1,"test" , "test" ,user1) 
const note2 = new Note(2,"test2" , "test2" ,user1)
// const note1 = new Note(1,"test" , "test" ,user1) // all user data
console.log({note1});

//////////////////////////////////////////////////////////////////////////////////////////////////

// 4. Composition– NoteBook and Notes (1 Mark)

class NoteBook {

    public notes:Note[]=[];

    constructor(){

    }

    public addNote(value:Note){
        this.notes.push(value)
        return this.notes
    }
    public removeNote(id: number) {
    this.notes = this.notes.filter(note => note.id !== id);
    return this.notes
    }
}

const noteBook = new NoteBook();
console.log(noteBook.addNote(note1));
console.log(noteBook.addNote(note2));
console.log(noteBook.removeNote(note2.id));

////////////////////////////////////////////////////////////////////////////////

// 5. Aggregation – User and Notebook (1 Mark)

user1.addNotebook(noteBook);
user1.addNotebook(noteBook);

console.log(user1.notebooks);

////////////////////////////////////////////////////////////////////////////////
// 6.Association – Note and User (1 Mark)

const note3 = new Note(3,"test3" , "test3" ,user1)
console.log(note3.userId.id);

////////////////////////////////////////////////////////////////////////////////
// 7. Generics– Data Storage(1 Mark)

class Storage<T> {

    private data: T[] = [];

    constructor() {

    }

    public addItem(item: T): void {
        this.data.push(item);
    }

    public removeItem(item: T): void {
        this.data = this.data.filter(i => i !== item);
    }

    public getItems(): T[] {
        return this.data;
    }
}

const userStorage = new Storage<User>();

userStorage.addItem(user1);
console.log(userStorage.getItems());

const noteStorage = new Storage<Note>();

noteStorage.addItem(note1);
console.log(noteStorage.getItems());

/////////////////////////////////////////////////////////////////////////////////////////////////