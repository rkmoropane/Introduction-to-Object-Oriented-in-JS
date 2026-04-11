// Create an object such that a student can add a subject
// the properties are id, name, age, subjects
// and the addSubject(subject)

const student = {
    id: 1,
    name: "Akhil Boddu",
    age: 25,
    subjects: [],
    addSubject(subject) {
        this.subjects = [...this.subjects, subject];
    }
}

student.addSubject("Maths");
console.log(student);
