class Person {
    constructor(id, name, age, email) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.email = email;
    }

    showDetails (){
        console.log(`
            ID: ${this.id}
            Name: ${this.name}
            Age: ${this.age}
            Email: ${this.email}
            `)
    }
}

class Student extends Person {
    constructor(id, name, age, email, subjects) {
        super(id, name, age, email);
        this.subjects = subjects
    }

    addSubject(subject) {
        this.subjects = [...this.subjects, subject];
        console.log(this.subjects)
    }
}

class Teacher extends Person{
    constructor(id, name, age, email, subjects) {
        super(id, name, age, email);
        this.subjects = subjects
    }

    addSubject(subject) {
        this.subjects = [...this.subjects, subject];
        console.log(this.subjects)
    }
}

class Parent extends Person{
    constructor(id, name, age, email) {
        super(id, name, age, email);
    }
}

const akhil = new Student(1, "akhil", 23, "akhilboddu@gmail.com", ["Math"]);
const parent = new Parent(2, "parent", 45, "parent@gmail.com");
akhil.showDetails();
parent.showDetails();

