import * as repo from "../repository/studentRepository.js";

export const addStudent = async ({id, name, password}) => {
    if(await repo.findStudentById(id)) return false;
    await repo.createStudent({_id: id, name, password});
    return true;
}

export const findStudent = async id => {
    const student = await repo.findStudentById(id);
    return student;
}

export const deleteStudent = async id => {
    const student = await repo.deleteStudentById(id);
    return student;
}

export const updateStudent = async (id, data) => {
    const student = await repo.updateStudent(id, data, {new: true});
    return student;
}

export const addScore = (id, exam, score) => repo.updateStudentScores(id, exam, score);

export const findByName = async (name) => {
    const students = await repo.findStudentByName(name);
    return students;
}

export const countByNames = (names) => repo.countStudentsByName(names);

export const findByMinScore = async (exam, minScore) => {
    const students = await repo.findStudentByMinScore(exam, minScore);
    return students;
}