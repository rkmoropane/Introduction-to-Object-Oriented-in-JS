function student(id, name, age, subjects) {
    this.id = id,
    this.name = name,
    this.age = age,
    this.subjects = subjects
}

const akhil = new student(1, "akhil", 23, ["Math"]);
const asif = new student(2, "asif", 23, ["Math", "Chem"]);

student.prototype.addSubject = function(subject) {
    this.subjects = [...this.subjects, subject];
}

akhil.addSubject("Bio");
console.log(akhil, asif) 