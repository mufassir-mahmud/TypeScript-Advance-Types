const createArrString = (value: string) => [value];
const createArrNumber = (value: number) => [value];
const createArrBoolean = (value: boolean) => [value];

// const arrString = createArrString('Apple');
// console.log(arrString);
// const arrNumber = createArrNumber(123);
// console.log(arrNumber);
// const arrBoolean = createArrBoolean(true);

const createArrGeneric = <T>(value: T) => [value]
const arrString = createArrGeneric('Apple');
console.log(arrString);
const arrNumber = createArrGeneric(123);
console.log(arrNumber);
const arrBoolean = createArrGeneric(true);
console.log(arrBoolean);

const createArrTupleGeneric= <X,Y> (param1: X, param2: Y) => {
    return [param1, param2]
}

const res1 = createArrTupleGeneric(222,'Mufassir');
console.log(res1);
const res2 = createArrTupleGeneric({
    id: 123, name: 'Mufassir'
}, 'SEU');
console.log(res2);

const addStudentToCourse = <T>(studentInfo: T) =>{
    return {
        course: 'Next Level',
        ...studentInfo
    }
}

const student1 = {
    id: 123,
    name: 'Mufassir',
    completed: 'Course1'
}
const student2 = {
    id: 345,
    name: "Jhankar Mahbub",
    role: 'instructor'
}

// const add1 = addStudentToCourse(student1)
// const add2 = addStudentToCourse(student2)
// console.log(add1,add2);