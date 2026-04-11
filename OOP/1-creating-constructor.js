// Create an object such that a student can add a subject
// the properties are id, name, age, subjects
// and the addSubject(subject)

// let student = {
//     id: 1,
//     name: "Akhil Boddu",
//     age: 23,
//     subjects: [],
//     addSubject(subject) {
//         this.subjects = [...this.subjects, subject]
//     }
// }

// console.log(student)
// student.addSubject("Maths");
// student.addSubject("Chemistry");
// console.log(student)

// constructor function = instantiate objects
function student(id, name, age, subjects) {
    this.id = id,
    this.name = name,
    this.age = age,
    this.subjects = subjects
}

const akhil = new student(1, "akhil", 23, ["Math"]);
const asif = new student(2, "asif", 23, ["Math", "Chem"]);
console.log(akhil, asif)