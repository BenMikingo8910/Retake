// const b = 'IT, Computer, Technology, Photographer, Videography';

// console.log(b.split(', '));

// arrays -> Variables that hold multiple values
// const numbers = new Array(1,2,3,4,5,6,7);
// const fruits = ['mangos','oranges','avocados','apples'];
// fruits[4] = 'grapes';
// fruits.unshift('strawberries');
// fruits.pop();
// console.log(Array.isArray('fruits'))
// console.log(fruits.indexOf('oranges'))

// console.log(numbers);
// console.log(fruits);

// const person = {
//     firstName : 'Ben',
//     lastName : 'Suda',
//     age : 22,
//     hobbies : ['music','movies','sports','travel'],
//     address : {
//         street : 'Waiyaki way',
//         city : 'Kiambu',
//         state : 'Muthiga'
//     }
// }

// console.log(person);

// const school = {
//     name : 'Heidemarie',
//     population : 1278,
//     pupils : 1234,
//     staff : 44,
//     address : {
//         street : 'M.Nort rd',
//         city : 'Nairobi',
//         state : 'Huruma',
//     },
//     level : 'c1',
// }

// console.log(school);

// const todos = [
//     {
//         id: 1,
//         text: 'Wash utensils',
//         isCompleted: true
//     },
//     {
//         id: 2,
//         text: 'revision',
//         isCompleted: true
//     },
//     {
//         id: 3,
//         text: 'Garage',
//         isCompleted: true
//     },
// ];

// // const todoJSON = JSON.stringify(todos)
// // console.log(todoJSON);
// for(let todo of todos){
//     console.log(todo.id);
// }



// // For --> Used when you know number of times you want to repeat
// for(let i = 19; i>1; i--){
//     console.log(`For Loop Number: ${i}`);
// }

// // while --> Used when you want to repeat something, as long as condition is met
// let i = 20;
// while(i>1){
//     console.log(`While Loop Number: ${i}`);
//     i--;
// }

// for(let i = 0; i<todos.length;i++){
//     console.log(todos[i].text);
// }

// let names = ["Ben","Steve","Sue","Moh"];
// for(let a = 0; a < names.length; a++){
//     console.log(names[a]);
// }

// let fruits = ["Mango", "Apple", "Banana"];

// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }

// let b = 2026;
// while(b>2003){
//     console.log(`While Loop Number: ${b}`);
//     b--;
// }

// forEach, map,filter 
// a.forEach --> Array method used to go through every item inside an array
// b.map --> Array method that goes through every item, changes each one, and gives back a new array with the results
// c.filter --> A JavaScript array method that creates a new array containing only the items that satisfy a particular condition/ Allows user to create a new array based on a condition


// 1. Triple
// const numbers = [1,2,3,4,5,6];
// const tripled = numbers.map(n => n * 3);

// console.log(tripled);
// // 2.Greeting
// const names = ["Amina","Brian","Cynthia"];
// const greeting = names.map(names => `Hello, ${names}!`);

// console.log(greeting);
// // 3. Namelength
// const fruits = ["Mango","Apple","Watermelon"];
// const namelength = fruits.map(word => word.length);

// console.log(namelength);
// // 4. Extract a property
// const products = [
//     { name: "Sugar", price: 180 },
//     { name: "Rice", price: 220 },
//     { name: "Soap", price: 95 },
// ];
// const price = products.map(p => p.price);

// console.log(price);
// // 5. Discount
// const product = [
//     { name: "Sugar", price: 180 },
//     { name: "Rice", price: 220 },
//     { name: "Soap", price: 95 },
//     { name: "Flour", price: 195},
// ];
// const discount = products.map(p => ({ name: p.name, price: p.price * 0.9 }));

// console.log(discount);
// // 6. link
// const produce = [
//     { name: "Sugar", price: 180 },
//     { name: "Rice", price: 220 },
//     { name: "Soap", price: 95 },
//     { name: "Flour", price: 195},
// ];
// const html = products.map(p => `<li>${p.name} - KES ${p.price}</li>`).join("");

// console.log(html);

// // Conditions 
// // Comparison operators
// // Operator	Meaning
// // ===	equal (value and type)
// // !==	not equal
// // > <	greater / less than
// // >= <=	greater or equal / less or equal

// // if condition --> Used to execute a block of code when a condition is met/a condition is true. 
// // else --> used to specify block of code to be executed if a condition is not true. 
// // else if --> used to specify a new condition if the first [if] is nottrue/ is false
// // nested if --> an if inside an if. The inner one is only checked if the outer one is true ==> When you use || there shall be an output since one of the conditions is true but if you use && there shall be an output only if both conditions are met
// // Ternary operator --> The ternary operator is a short form of if...else that picks one of two values. It's the only JavaScript operator that takes three parts, which is where the name comes from.

// const  x = 11;

// if (x == 10){
//     console.log('x is 10');
// } else if (x > 10){
//     console.log('x is greater than 10')
// } else{
//     console.log('Smile Jesus loves you')
// }

// let time = 22;
// if (time < 10){
//     console.log('Good morning')
// } else if(time < 20){
//     console.log('Good day')
// } else{
//     console.log('Good evening')
// }

// const z = 6;
// const y = 15;

// if (z > 5 && y > 10){
//     console.log('z is more than 5 and y is more than 10')
// }

// const f = 21;
// const color = f < 10 ? 'pink' : 'blue';

// console.log(color);

// // Functions -->Reusable code blocks designed for particular tasks
// function addNums(num1, num2){
// return num1 + num2;
// }
// console.log(addNums(6,7));

// // function 2    =>Arrow Functions allow a shorter syntax for function expressions
// const e = num3 => num3 + 6;

// console.log(e(8));

// const multiply = (a, b) => a*b;

// console.log(multiply(15, 15));

// // Constructor function
// function Person(firstName, lastName, dob){
//     this.firstName = firstName;
//     this.lastName = lastName;
//     this.dob = new Date(dob);
// }
// Person.prototype.getBirthYear = function(){
//     return this.dob.getFullYear();
// }
// Person.prototype.getFullName = function(){
//     return`${this.firstName} ${this.lastName}`;
// }
// Person.prototype.getAge = function () {
//     const today = new Date();
//     let age = today.getFullYear() - this.dob.getFullYear();

//     // Haven't had a birthday yet this year? Subtract 1.
//     const hadBirthday =
//         today.getMonth() > this.dob.getMonth() ||
//         (today.getMonth() === this.dob.getMonth() &&
//          today.getDate() >= this.dob.getDate());

//     if (!hadBirthday) {
//         age--;
//     }

//     return age;
// }
// // Instantiate object --> means to create an instance (an actual object) from a blueprint, usually a class or constructor function. The blueprint describes what something looks like; an instance is a real one built from it. 
// const person1 = new Person('Ben', 'Son', '4-2-2004');
// const Person2 = new Person('Yvone', 'Aluta', '9-1-2004');

// console.log(person1.getFullName());
// console.log(Person2);
// console.log(person1.getBirthYear());   // 2004
// console.log(person1 instanceof Person); // true
// console.log(person1.getAge());



// Selectors
// Single element --> Use getelementbyid & queryselector
// console.log(document.getElementById('my-form'));
// console.log(document.querySelector('h1'));

// Multiple element --> Use getelements & queryselectorall
// // console.log(document.querySelectorAll('.item'))
// const ul = document.querySelector('.items');
// ul.remove();
// ul.lastElementChild.remove();
// ul.firstElementChild.textContent = 'Hello';
// ul.children[1].innerText = 'Mikingo';
// ul.lastElementChild.innerHTML = '<h1>Aluta Continua</h1>'

// const btn = document.querySelector('.btn');
// btn.style.background = 'navy';

// btn.addEventListener('click', (e) =>{
//     e.preventDefault();
//     console.log(e);
// });




// const myForm = document.querySelector('#my-form');
// const nameInput = document.querySelector('#name');
// const emailInput = document.querySelector('#email');
// const msg = document.querySelector('.msg');
// const userList = document.querySelector('#users');

// myForm.addEventListener('submit', onSubmit);

// function onSubmit(s){
//     s.preventDefault();

//     if(nameInput.value === '' || emailInput.value === ''){
//         msg.classList.add('error');
//         msg.innerHTML = 'Please FILL ALL FIELDS';

//         setTimeout(()=> msg.remove(), 4000);
//     } else{
//     const li = document.createElement('li');
//     li.appendChild(document.createTextNode(`${nameInput.value} : ${emailInput.value}`));

//     userList.appendChild(li);

//     // clear fields for new data
//     nameInput.value = '';
//     emailInput.value = '';
//     }
// }



// For Loop --> Repeat a code for a limited amount of times
// for (let u = 4; u <= 16; u+=3){
//     console.log(u);
// }
// for(let r = 2; r <= 22; r++){

//     if(r == 15){
//         break;
//     }
//     else{
//         console.log(r);
//     }
// }


// for (let j = 0; j<7; j++){
//     console.log(`The current value of j is: ${j}.`)
//     for (let k = 1; k<8; k++){
//         console.log(`k: ${k}`);
//     }
//     console.log("------------")
// }


// for (let q = 0; q < 101; q++){
//     for (let p = 0; p < 101; p++){
//         console.log(`${q} x ${p} = ${q * p}`)
//     }
//     console.log("------------");
// }

const myInventory =[["Item: Computers","Price: $2000","Inventory: 17"],["Item: Speakers","Price: $400","Inventory: 21"],["Item: Headphones","Price: $200","Inventory: 56"],["Item: Hard-disks","Price: $10","Inventory: 36"],["Item: Wireless Keyboard","Price: $21","Inventory: 43"],["Item: Mouse","Price: $5","Inventory: 28"],["Item: Router","Price: $250","Inventory: 32"],["Item: Fans","Price: $32","Inventory: 12"],["Item: Flash-disk","Price: $11","Inventory: 432"],["Item: Drones","Price: $543","Inventory: 102"]];
for (let d = 0; d < myInventory.length; d++){
    if (d > 0){
        console.log("------------");
    }
    for (let f = 0; f < myInventory[d].length; f++){
    console.log(myInventory[d][f]);
    }
}