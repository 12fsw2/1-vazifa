// 1-masala
// const p1 = new Promise(resolve => {
//   setTimeout(() => resolve("Promise 1"), 3000)
// })

// const p2 = new Promise(resolve => {
//   setTimeout(() => resolve("Promise 2"), 1000)
// })

// const p3 = new Promise(resolve => {
//   setTimeout(() => resolve("Promise 3"), 2000)
// })

// Promise.race([p1, p2, p3])
//   .then(result => console.log(result));



// 2-masala
// class Animal {
//   constructor(name) {
//     if (this.constructor === Animal) {
//       throw new Error("Animal abstract class")
//     }
//     this.name = name
//   }

//   sound() {
//     throw new Error("sound() method override qilinishi shart")
//   }
// }

// class Dog extends Animal {
//   sound() {
//     return "Vov-vov"
//   }
// }

// class Cat extends Animal {
//   sound() {
//     return "Miyov"
//   }
// }

// class Cow extends Animal {
//   sound() {
//     return "Muuu"
//   }
// }

// const dog = new Dog("Rex")
// const cat = new Cat("Murka")
// const cow = new Cow("Olma")

// console.log(dog.name, dog.sound());
// console.log(cat.name, cat.sound());
// console.log(cow.name, cow.sound());


// 3-masala
// class Utils {
//   static add(a, b) {
//     return a + b
//   }

//   static multiply(a, b) {
//     return a * b
//   }

//   static isPositive(num) {
//     return num > 0
//   }
// }

// console.log(Utils.add(2, 3));
// console.log(Utils.multiply(4, 5));
// console.log(Utils.isPositive(10));


// 4-masala
// class User {
//   #password

//   constructor(username, password) {
//     this.username = username
//     this.#password = password
//   }

//   getPassword() {
//     return this.#password
//   }

//   setPassword(newPassword) {
//     if (newPassword.length >= 6) {
//       this.#password = newPassword
//     } else {
//       console.log("Parol kamida 6 ta belgidan iborat bo‘lsin");
//     }
//   }
// }

// const user = new User("Abror", "123456")
// console.log(user.getPassword());

// user.setPassword("abcdef")
// console.log(user.getPassword());