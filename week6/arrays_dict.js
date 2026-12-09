//lists 

// let names = []; // empty array

let names= ["John", "Jane", "Jack", "Jill"]; // array with 4 elements

console.log(names); // prints the entire array


//accessing an array
console.log(names[0]); // prints the first element of the array
console.log(names[2]);

console.log(names.length); // prints the length of the array



let ages= [20, 25, 30, 35, 40];

ages[2]=31;

console.log(ages); // prints the entire array


names= ["John", "Jane", "Jack", "Jill"];

//find the index of an element in the array

position=names.indexOf("Jill");
console.log("Position of Jane:", position);

let fruits=[];
console.log(fruits); // prints the entire array

fruits.push("Apple"); // adds an element to the end of the array

console.log(fruits);

fruits.push("Banana");
fruits.push("Orange");

console.log(fruits);

//delete an element from the end of the array
fruits.pop(); //uses stack princple - LIFO - last in first out

console.log(fruits);

names= ["John", "Jane", "Jack", "Jill"];
//remove an element at a specific index
names.splice(1,1); //removes 1 element at index 1
console.log(names);


//dictionaries - stores key value pairs

let person ={
    name: "John",
    age: 30,
    city: "New York",
    work: "Engineer"
}

console.log(person); // prints the entire dictionary

console.log(person.name); // prints the value of the key name
console.log(person["age"]); // prints the value of the key age

//updating
person['work']="Doctor"; // updates the value of the key work
console.log(person);