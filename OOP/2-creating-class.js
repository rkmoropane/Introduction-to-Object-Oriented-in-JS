// create your first student class in JS

class Student {
    constructor(id, name, age, subjects) {
        this.id = id,
        this.name = name,
        this.age = age,
        this.subjects = subjects
    }

    addSubjects(subject) {
        this.subject = [...this.subject, subject];
        console.log(this.subjects);

    }
}

const akhil = new Student(1, "akhil", 23, ["Math"]);
const asif = new Student(2, "asif", 23, ["Math", "Chem"]);
// akhil.addSubject("Chemistry");

console.log([akhil, asif])

