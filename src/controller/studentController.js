import * as repo from "../repository/studentRepository.js";

export const addStudent = (req, res) => {
    const success = repo.addStudent(req.body);
    if(success) {
        res.status(204).send();
    } else {
        res.status(409).send();
    }
}

export const findStudent = (req, res) => {
    const student = repo.findStudent(+req.params.id);
    if(student) {
/*        const {password, ...studentWithoutPassword} = student;
        res.json(studentWithoutPassword);*/
        res.json(student);
    } else {
        res.status(404).send();
    }
}

export const updateStudent = (req, res) => {
    const update_student = repo.updateStudent(+req.params.id, req.body);
    if(update_student) {
        res.status(204).send();
    } else {
        res.status(404).send();
    }

}

export const deleteStudent = (req, res) => {
    const delete_student = repo.deleteStudent(+req.params.id);
    if(delete_student) {
        res.status(204).send();
    }
    else {
        res.status(404).send();
    }
}

export const addScore = (req, res) => {
    const add_score = repo.addScore(+req.params.id, req.body);
    if(add_score) {
        res.status(204).send();
    } else {
        res.status(404).send();
    }
}

export const findByName = (req, res) => {
    const students = repo.findByName(req.params.name);
    res.json(students);
}

export const countByName = (req, res) => {
    const names = req.query.names;
    const count = repo.countByName(names);
    res.json(count);
}

export const findByMinScore = (req, res) => {
    const studentListMinScore = repo.findByMinScore(req.params.exam, req.params.minScore);
    res.json(studentListMinScore);
}