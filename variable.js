// // var name='vansh';
// // for (let i=0;i<500;i++){
// //  console.log(name);
// // }

// var name='vansh';
// var name1='vansh soni';
// function myname(name){
//     for (let i=0;i<50;i++){
//     console.log(name);
// }
// }
// myname('vansh');
// myname('vansh soni');

// var age=20;
// function getName(){
//     console.log(getName('Ram'));
// }
// console.log(age);
// console.log(getName);

// var getName=function(a){
//     let a=10;
// }

// let array = [10, 25, 5, 80, 45, 60];
// let array2 = [10, 25, 5, 80, 45, 60, 100];

// function findlargestNumber(array) {
//     let largestNumber = array[0];
//     for (let i = 0; i < array.length; i++) {
//         if (array[i] > largestNumber) {
//             largestNumber = array[i];
//         }
//     }
//     return largestNumber;
// }
// console.log(findlargestNumber(array));
// console.log(findlargestNumber(array2));

// create a function greet user after taking name first.
// let uname=prompt ("enter name");
// function greet (uname){
//     console.log ("HI USER"+uname);
// }
// greet(uname);

//creat a list then create function which print all elements of list and/array

// let li=[10,23,234,454,234,2344643,2353];
// let l2=[123,123124,1243543,124235];
// function ppli(lii){
//     for (let i=0;i<=lii.length;i++){
//           return (lii);
//     }
// }
// console.log(ppli(li));
// console.log(ppli(l2))


// alert("hi user")

// console.log(a)
// console.log(b)
// console.log(rollNO);
// var a = 10;
// let b = 20;

// const rollNO = 200;



/* 
DOM - (document object model) 
or (document object manuplation) JAVA SCRIPT OBJECT.
FETCH -
*/



const apiURL = "https://dummyjson.com/recipes";

document.addEventListener('DOMContentLoaded', function() {

    const recipesElement = document.getElementById("recipes");

    fetch(apiURL)
    .then((response) => response.json())
    .then((data) => {

        const recipesData = data.recipes;

        console.log(recipesData);

        recipesData.forEach((recipe) => {

            const newRecipeElement = document.createElement('div');

            newRecipeElement.className = 'recipe';

            newRecipeElement.innerHTML = `
                <img src="${recipe.image}" alt="recipe image">
            `;
            recipesElement.appendChild(newRecipeElement);
        });
    });
});


// https://pokeapi.co/api/v2/pokemon/ditto


// const apiurl = "https://pokeapi.co/api/v2/";

// document.addEventListener("DOMContentLoaded", function () {
//     const pokimonElement = document.getElementById("pokimon");
//     fetch(apiurl)
//         .then((response) => response.json())
//         .then((data) => {
// console.log(data.name)




// function a() {
//     let va = 30;
//     console.log("A:", va);

//     function b() {
//         let va = 20;
//         console.log("B:", va);

//         function c() {
//             let va = 10;
//             console.log("C:", va);
//         }

//         c();
//     }

//     b();
// }

// a();










//             const namepokemonelement=document.createElement('div');
             
//               namepokemonelement.className='name';
              
//               namepokemonelement.innerText = data.name;

//             pokimonElement.appendChild(namepokemonelement);
//         })

// })



// console.log("Hello");
// setTimeout(() => {
//   console.log ("vansh");
// },0);
// console.log("Good Morning");
// console.log ("Vansh Soni");
// console.log ("b")


// console.log("Hello");

// setInterval(function() {
//     console.log("Welcome");
// }, 2000);


// setTimeout(() => {
//   console.log ("vansh");
// },0);

// console.log("Good Morning");



// console.log ("Vansh Soni");
// 1 - function after 10 sec tell user name like hlo ram we can take name by user by function after 2 sec .

// let  name;

// setInterval(function() {
//     name = prompt("Enter your name:");
// }, 2000);

// setTimeout(() => {
//     alert("Hello " + name);
// }, 10000);


// let name;

// setInterval(function() {
//     name = prompt("Enter your name:");
// }, 2000);

// setTimeout(() => {
//     alert.log("Hello " + name);
// }, 10000);



// setTimeout(()=>{


// },4000)


// function greet (cb){
//   console.log ("Good Morning");
// cb();
// }

// function sayGreet(name="Sk"){
//   console.log (name);
// // }

// console.log(a(function b(){

// let va=20;
// return va;
// }))

// console.log(a());


// function a(callback) {
//     console.log(callback());
// }

// a(function b() {
//     let va = 20;
//     return va;
// });


// function a(cb) {
//     let va = 10;
//     va = cb();
//     return va;
// }
// console.log(a(function() {
//     let va = 20;
//     return va;
// }));


// having function a , having a function b , b having function c;
// a calling b , b calling c.
// in a va=30;
// in b va =20;
// in c va =10;


// function a() {
//     let va = 30;
//     console.log(va);
//     b();
// }

// function b() {
//     let va = 20;
//     console.log(va);

//     c();
// }

// function c() {
//     let va = 10;
//     console.log(va);
//  a();
// }
// console.log(a(function b() {
//     let va = 20;
//     return va;
// }));
// console.log(b(function c() {
//     let va = 20;
//     return va;
// }));


function a(cb) {
    let va = 30;
    console.log(va);
    cb();
}

function b(cb) {
    let va = 20;
    console.log(va);
    cb();
}

function c() {
    let va = 10;
    console.log(va);
}

console.log (a(function() { b(function() {c();
    });
}));
dfwjhbfw
sddgvasfg
asgasg
