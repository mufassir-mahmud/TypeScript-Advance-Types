type Student = {
    id: number;
    name: string
}
const addStudentToUni = <T extends Student>(studentInfo: T) =>{
    return {
        course: 'Next Level',
        ...studentInfo
    }
}

const sid1 = {
    id: 123,
    name: 'Mufassir',
    completed: 'Course1'
}
const add1 = addStudentToUni(sid1)
const sid2 = {
    id: 345,
    name: "Jhankar Mahbub",
    role: 'instructor'
}