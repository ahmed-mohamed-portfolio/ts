// console.log("dfgkjhgfdhjk");
// let x:string = "ddddddd"
// console.log(x);

import { bootstrap } from "./app.controller";

// class User {
//     x:string = "ddddd"
//     constructor(y:string){

//     }

//     get(){
//       return  this.x
//     }
// }

// let user = new User("cccc")
// console.log(user);

// interface user {
//   name: string
//   age: number
// }

// class Person {

//   name: string
//   private _age: number

//   constructor(user: user) {
//     this.name = user.name;
//     this._age = user.age;
//   }

//   public get age(): number {
//     return this._age
//   }

//   public set age(value: number) {
//     this._age = value
//   }


// }

// const p1 = new Person({ name: "sss", age: 123 })
// console.log(p1.age);



// class Student extends Person {

//   studentId: string

//   constructor(studentId: string, user: user) {
//     super(user)
//     this.studentId = studentId
//   }

//   sayHello() {
//     console.log(`the new person is ${this.name} and his age is ${this.age} and id is ${this.studentId}`);
//   }

// }

// // const user1 = new Person({ name: "ahmed", age: 11 })
// const user2 = new Student("1212", { name: "sdfgh", age: 23 })

// user2.sayHello()


// class Courses {
//   name: string

//   constructor(name: string) {
//     this.name = name
//   }
// }

// class Student {
//   name: string
//   age: number
//   courses: Courses[]

//   constructor(name: string, age: number, courses: Courses[]) {
//     this.name = name
//     this.age = age
//     this.courses = courses
//   }
// }


// let course_1 = new Courses("nodejs")
// let course_2 = new Courses("c++")

// let student = new Student("ahmed", 12, [course_1, course_2])

// class Player {
//   constructor(public name: string) {}
// }

// class Team {
//   constructor(public players: Player[]) {}
// }

// const player = new Player("Ali")
// const team = new Team([player])


// interface AuthService {
//   login(email: string, password: string): void;
// }

// class ApiAuthService implements AuthService {
//   login(email: string, password: string): void {
//     console.log("Checking database...");
//     console.log("Generating token...");
//     console.log("User logged in");
//   }
// }

// const auth: AuthService = new ApiAuthService();

// auth.login("test@gmail.com", "123456");



// Generic
// function printList<T1, T2>(x: T1, y: T2): T1 { return x }
// printList<number, string>(111, "hello")
// printList<string, boolean>("1", true)

bootstrap()