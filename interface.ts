// type User = {
//     name: string;
//     age: number
// }
// type Role = {
//     role: 'admin' | 'user'
// }
// type UserRole = User & Role
// interface Iuser {
//    name: string;
//     age: number 
// }
// interface IuserWithRole extends Iuser{
//     role: 'admin' | 'user'
// }
// const user1 : UserRole ={
//     name: 'Mr.X',
//     age: 23,
//     role: 'admin'
// }
// const user2: IuserWithRole ={
//     name: 'Mr.Y',
//     age: 24,
//     role: 'user'
// }

// interface IFriends {
//     [index: number] : string
// }
// const friends : IFriends = ['A', 'B', 'C']

// interface IAdd {
//     (num1: number, num2: number) : number
// }
// const add : IAdd = (num1,num2) => num1+num2;
// console.log(add(2,2));
