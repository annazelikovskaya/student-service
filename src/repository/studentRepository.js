import {Student} from "../model/student.js";

//const students = new Map();

export const students = new Map([
    [1001, new Student(1001, "Peter", "peter123")],
    [1002, new Student(1002, "John", "john456")],
    [1003, new Student(1003, "Mary", "mary789")],
    [1004, new Student(1004, "Anna", "anna321")],
]);

students.get(1001).scores = { Math: 95, History: 88 };
students.get(1002).scores = { Math: 78, History: 82 };
students.get(1003).scores = { Math: 90, Physics: 91 };
students.get(1004).scores = { Math: 85, History: 89 };

export const addStudent = ({id, name, password}) => {
    if (students.has(id)) {
        return false;
    }
    students.set(id, new Student(id, name, password));
    return true;
}

export const findStudent = id => students.get(id);

export const deleteStudent = id => students.delete(id);

export const updateStudent = (id, {password}) => {
    const student = students.get(id);
    if (!student) return false;
    student.password = password;
    students.set(id, student);
    return true;
}

export const addScore = (id, {examName, score}) => {
    const student = students.get(id);
    if(!student) return false;
    student.scores[examName] = score;
    students.set(id, student);
    return true;
}

export const findByName = name => [...students.values()].filter(student => student.name === name);

export const countByName = names => [...students.values()].filter(student => names.includes(student.name)).length;

export const findByMinScore = (exam, minScore) => [...students.values()].filter(student => student.scores[exam] >= minScore);