// using different array methods instead of loops

// Create an array
let mobiles = ["Samsung", "Apple", "OnePlus"];

// 1. push() - Add an element at the end
mobiles.push("Vivo");
console.log("After push:", mobiles);

// 2. pop() - Remove the last element
mobiles.pop();
console.log("After pop:", mobiles);

// 3. shift() - Remove the first element
mobiles.shift();
console.log("After shift:", mobiles);

// 4. unshift() - Add an element at the beginning
mobiles.unshift("Oppo");
console.log("After unshift:", mobiles);

// 5. includes() - Check whether an element exists
console.log("Includes Apple:", mobiles.includes("Apple"));

// 6. indexOf() - Find the position of an element
console.log("Index of OnePlus:", mobiles.indexOf("OnePlus"));

// 7. join() - Convert array into a string
console.log("Join mobiles:", mobiles.join(", "));

// 8. reverse() - Reverse the array
console.log("Reverse mobiles:", [...mobiles].reverse());

// 9. sort() - Sort the array alphabetically
console.log("Sorted mobiles:", [...mobiles].sort());