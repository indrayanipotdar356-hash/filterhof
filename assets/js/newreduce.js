//  REDUCE – 30  Tasks



// Array 1 (Numbers)
const numbers1 = [12, 5, 8, 130, 44, 22, 99, 7, 15];

// 1. Sum of all numbers
let result = numbers1.reduce(function (acc, cv) {
  acc = acc + cv;
  return acc;
}, 0);
console.log(result);

// 2. Product of all numbers
let result1 = numbers1.reduce(function (acc, cv) {
  acc = acc * cv;
  return acc;
}, 1);
console.log(result1);

// 3. Find the maximum number
let result2 = numbers1.reduce(function (acc, cv) {
  if (cv > acc) {
    acc = cv;
  }
  return acc;
}, numbers1[0]);
console.log(result2);

// 4. Find the minimum number
let result3 = numbers1.reduce(function (acc, cv) {
  if (cv < acc) {
    acc = cv;
  }
  return acc;
}, numbers1[0]);
console.log(result3);

// 5. Count how many numbers are even
let result4 = numbers1.reduce(function (acc, cv) {
  if (cv % 2 === 0) {
    acc = acc + 1;
  }
  return acc;
}, 0);
console.log(result4);

// 6. Count how many numbers are odd
let result5 = numbers1.reduce(function (acc, cv) {
  if (cv % 2 !== 0) {
    acc = acc + 1;
  }
  return acc;
}, 0);
console.log(result5);

// 7. Find average of numbers
let result6 = numbers1.reduce(function (acc, cv) {
  acc = acc + cv;
  return acc;
}, 0) / numbers1.length;
console.log(result6);

// 8. Find difference between sum of even and odd numbers
let result7 = numbers1.reduce(function (acc, cv) {
  if (cv % 2 === 0) {
    acc = acc + cv;
  } else {
    acc = acc - cv;
  }
  return acc;
}, 0);
console.log(result7);

// 9. Create object { greaterThan50, lessOrEqual50 }
let result8 = numbers1.reduce(function (acc, cv) {
  if (cv > 50) {
    acc.greaterThan50.push(cv);
  } else {
    acc.lessOrEqual50.push(cv);
  }
  return acc;
}, {
  greaterThan50: [],
  lessOrEqual50: []
});
console.log(result8);

// 10. Convert array into object { index: value }
let result9 = numbers1.reduce(function (acc, cv, index) {
  acc[index] = cv;
  return acc;
}, {});
console.log(result9);
/////////////////////////////////////////////////////////////////////////////////////////////////
// Array 2 (Products)
const products1 = [
  { name: "Laptop", price: 1000, qty: 2 },
  { name: "Phone", price: 500, qty: 5 },
  { name: "Tablet", price: 800, qty: 1 },
  { name: "Headphones", price: 200, qty: 10 }
];

// 11. Calculate total cart value
// 12. Find product with highest price
// 13. Find product with lowest qty
// 14. Group products into { expensive, cheap }
// 15. Create object { productName: totalValue }

// Array 3 (Students)
const students1 = [
  { name: "Aman", marks: [80, 70, 90] },
  { name: "Ravi", marks: [60, 75, 85] },
  { name: "Neha", marks: [95, 88, 92] },
  { name: "Simran", marks: [50, 60, 65] }
];

// 16. Calculate total marks of each student
// 17. Find student with highest total marks
// 18. Find student with lowest average marks
// 19. Create object { studentName: averageMarks }
// 20. Count students scored > 250 total

// Array 4 (Words)
const words1 = ["apple", "banana", "mango", "apple", "orange", "banana", "apple"];

// 21. Count frequency of each word
// 22. Find word with maximum occurrence
// 23. Remove duplicates (unique words array)
// 24. Create string of all words joined with "-"
// 25. Find total characters in all words

// Array 5 (Transactions)
const transactions1 = [
  { id: 1, type: "credit", amount: 1000 },
  { id: 2, type: "debit", amount: 200 },
  { id: 3, type: "credit", amount: 500 },
  { id: 4, type: "debit", amount: 300 },
  { id: 5, type: "credit", amount: 200 }
];

// 26. Find net balance (credits - debits)
// 27. Separate total debit and credit in one object
// 28. Find transaction with max amount
// 29. Create object { credit: [ids], debit: [ids] }
// 30. Count transactions with amount > 400


// 🔥 FIND – 30 Medium + Advanced Tasks

// Array 1 (Numbers)
const numbers2 = [12, 5, 8, 130, 44, 22, 99, 7, 15];

// 1. Find first number > 50

let num1 = numbers2.find((num)=>{
	return num > 50;
});

console.log(num1);

// 2. Find first even number

let num2 = numbers2.find((num)=>{
	return num%2 === 0;
});
console.log(num2);


// 3. Find first odd number
let num3 = numbers2.find(num =>num % 2 !==0)

console.log(num3);
// 4. Find first number divisible by 5

let num4 = numbers2.find((num)=>{
	return num %5 === 0;
});

console.log(num4);


// 5. Find first number which is prime
// 6. Find first number < 10
let num5 = numbers2.find(num => num < 10)
console.log(num4);
// 7. Find first number which is multiple of 11
let num6 = numbers2.find(num => num % 11 === 0);
console.log(num6);

// 8. Find first number whose square > 100
let num7 = numbers2.find(  num =>num * num > 100);
console.log(num7);

// 9. Find first number between 20 and 50

let num8 = numbers2.find((num)=>{
	return num>20 && num< 50
}) ;
console.log(num8);

// 10. Find first number not divisible by 2 or 3
 let num9 = numbers2.find( num => num % 2 !== 0 || num % 3 !== 0);
console.log(num9);



// Array 2 (Products)
const products2 = [
  { name: "Laptop", price: 1000, qty: 2 },
  { name: "Phone", price: 500, qty: 5 },
  { name: "Tablet", price: 800, qty: 1 },
  { name: "Headphones", price: 200, qty: 10 }
];

// 11. Find first product with price > 700
let pr1  = products2.find((num)=>{
	return num.price > 700
});
console.log(pr1);

// 12. Find first product with qty > 5
let pr2 = products2.find(num=> num.qty > 5);
console.log(pr2);

// 13. Find first product with name starting with "P"
let pr3 = products2.find(num=> num.name.toLowerCase().startsWith('p'));
console.log(pr3);

// 14. Find first product with total value (price*qty) > 1000
let pr4 = products2.find(num=> num.price * num.qty > 1000);
console.log(pr4);

// 15. Find first product with name length > 6
let pr5 = products2.find(num=> num.name.length > 6);
console.log(pr5);

//////////////////////////////////////////////////////////
// Array 3 (Students)
const students2 = [
  { name: "Aman", marks: [80, 70, 90] },
  { name: "Ravi", marks: [60, 75, 85] },
  { name: "Neha", marks: [95, 88, 92] },
  { name: "Simran", marks: [50, 60, 65] }
];

// 16. Find first student with total marks > 250

let std1 = students2.find((num)=>{
   let sum = num.marks.reduce((acc, cv)=>{
	 acc = acc+ cv;
	 
		return acc
	},0)
	
	return sum > 250;
});
console.log(std1);
// 17. Find first student with average marks < 70

let std2 = students2.find((num)=>{
	let sum = num.marks.reduce((acc,cv)=>{
		
		acc = acc + cv
		return acc
	},0)
	
	return sum/ num.marks.length;
});
console.log(std2);
// 18. Find first student whose name starts with "N"

let std3 = students2.find(num=> num.name.toLowerCase().startsWith('n'));

console.log(std3);
// 19. Find first student who has scored 90 or more in any subject

let std4 = students2.find(num => num.marks >= 90);
console.log(std4);
// 20. Find first student whose total marks are even
let std5 = students2.find(num => num.marks % 2 ===0);
console.log(std5);


///////////////////////////////////////////////////////////////////////////////////////
// Array 4 (Words)
const words2 = ["apple", "banana", "mango", "apple", "orange", "banana", "apple"];

// 21. Find first word with length > 5
let w1 = words2.find((num)=> num.length  > 5);
console.log(w1);

// 22. Find first word starting with "b"

let w2 = words2.find(num => num.startsWith('b'));
console.log(w2);
// 23. Find first duplicate word

let arr = [];
let w3 = words2.find((num) =>{
	if(arr.includes(num)){
		return true
		
	}
	arr.push(num)
	
});
console.log(w3)
// 24. Find first word containing letter "n"

let w4 = words2.find(num=> num.toLowerCase().includes('n'));
console.log(w4);
// 25. Find first word ending with "e"
let w5 = words2.find(num=> num.toLowerCase().endsWith(''));
console.log(w5);
//////////////////////////////////////////////////////////////////////////
// Array 5 (Transactions)
const transactions2 = [
  { id: 1, type: "credit", amount: 1000 },
  { id: 2, type: "debit", amount: 200 },
  { id: 3, type: "credit", amount: 500 },
  { id: 4, type: "debit", amount: 300 },
  { id: 5, type: "credit", amount: 200 }
];

// 26. Find first credit transaction > 400

let td1 = transactions2.find(num=> num.type === "credit" &&  num.amount > 400);

console.log(td1)

// 27. Find first debit transaction < 300


let td2 = transactions2.find(num=> num.type === "debit" &&  num.amount < 300);

console.log(td2)

// 28. Find first transaction with id > 3


let td3 = transactions2.find(num => num.id > 3);
console.log(td3);

// 29. Find first transaction of type "debit"
let td4 = transactions2.find(num => num.type === "debit");
console.log(td4);


// 30. Find first transaction with amount exactly 200

let td5 = transactions2.find(num => num.amount === 200);
console.log(td5);


// FINDINDEX – 30 Tasks

// Array 1 (Numbers)
const numbers3 = [12, 5, 8, 130, 44, 22, 99, 7, 15];

// 1. Find index of first number > 50

let n1 = numbers3.findIndex(num => num > 50);

console.log(n1);

// 2. Find index of first even number

let n2 = numbers3.findIndex(num => num % 2);

console.log(n2);

// 3. Find index of first odd number

let n3 = numbers3.findIndex(num => num % 2 !== 0);

console.log(n3)
// 4. Find index of first number divisible by 5

let n4 = numbers3.findIndex(num => num% 5 === 0);

console.log(n4)

// 5. Find index of first number which is prime
// 6. Find index of first number < 10

let n5 = numbers3.findIndex(num => num < 10);

console.log(n5)

// 7. Find index of first number multiple of 11

let n6= numbers3.findIndex(num => num % 11 === 0);

console.log(n6)

// 8. Find index of first number whose square > 100
let n7= numbers3.findIndex(num => num * num>1000);


console.log(n7)


// 9. Find index of first number between 20 and 50

let n8 = numbers3.findIndex((num)=>{
	return num < 50 && num > 20
});
console.log(n8);

// 10. Find index of first number not divisible by 2 or 3
let n9 = numbers3.findIndex(num => num % 2 !== 0 || num %3 !== 0);

console.log(n9);
// Array 2 (Products)
const products3 = [
  { name: "Laptop", price: 1000, qty: 2 },
  { name: "Phone", price: 500, qty: 5 },
  { name: "Tablet", price: 800, qty: 1 },
  { name: "Headphones", price: 200, qty: 10 }
];

// 11. Find index of first product with price > 700

let prd1 = products3.findIndex(num=> num.price > 700);
console.log(prd1);
// 12. Find index of first product with qty > 5
let prd2 = products3.findIndex(num=> num.qty > 5);
console.log(prd2);

// 13. Find index of first product with name starting with "P"

let prd3 = products3.findIndex(num=> num.name.toLowerCase().startsWith('p'));
console.log(prd3);
// 14. Find index of first product with total value (price*qty) > 1000

let prd4 = products3.findIndex(num=> num.price * num.qty > 1000);
console.log(prd4);

// 15. Find index of first product with name length > 6
let prd5= products3.findIndex(num=>  num.length > 6);

console.log(prd5);
// Array 3 (Students)
const students3 = [
  { name: "Aman", marks: [80, 70, 90] },
  { name: "Ravi", marks: [60, 75, 85] },
  { name: "Neha", marks: [95, 88, 92] },
  { name: "Simran", marks: [50, 60, 65] }
];

// 16. Find index of first student with total marks > 250
let s1 = students3.findIndex(num => num.marks > 250);
console.log(s1);
// 17. Find index of first student with average marks < 70

let s2 = students3.findIndex(num => num.marks < 70);
console.log(s2);
// 18. Find index of first student whose name starts with "N"

let s3 = students3.findIndex(num => num.name.toLowerCase().startsWith('n'));

console.log(s3);
// 19. Find index of first student who scored 90 or more in any subject

let s4 = students3.findIndex(num => num.marks >=90);
console.log(s4);

// 20. Find index of first student whose total marks are even
let s5 = students3.findIndex(num => num.marks % 2 === 0);
console.log(s5);


// Array 4 (Words)
const words3 = ["apple", "banana", "mango", "apple", "orange", "banana", "apple"];

// 21. Find index of first word with length > 5

let wi1 = words3.findIndex(num=> num.length > 5);
console.log(wi1);
// 22. Find index of first word starting with "b"

let wi2 = words3.findIndex(num=> num.toLowerCase().startsWith('b'));

console.log(wi2);
// 23. Find index of first duplicate word

let w =[];

let wi3 = words3.findIndex((num)=>{
	if(w.includes(num)){
		return true
	}
	w.push(num)
	
});



console.log(wi3);

// 24. Find index of first word containing letter "n"
let wi4 = words3.findIndex(num=> num.toLowerCase().includes('n'));
console.log(wi4);
// 25. Find index of first word ending with "e"
let wi5 = words3.findIndex(num=> num.toLowerCase().startsWith('e'));
console.log(wi5);

/////////////////////////////////////////////////////////////////////////////////////
// Array 5 (Transactions)
const transactions3 = [
  { id: 1, type: "credit", amount: 1000 },
  { id: 2, type: "debit", amount: 200 },
  { id: 3, type: "credit", amount: 500 },
  { id: 4, type: "debit", amount: 300 },
  { id: 5, type: "credit", amount: 200 }
];

// 26. Find index of first credit transaction > 400

let tran1 = transactions3.findIndex(num=> num.type === "credit" && num.amount > 400);
console.log(tran1);
// 27. Find index of first debit transaction < 300


let tran2 = transactions3.findIndex(num=> num.type === "debit" && num.amount< 300);
console.log(tran2);

// 28. Find index of first transaction with id > 3


let tran3 = transactions3.findIndex(num=> num.id > 3);
console.log(tran3);
// 29. Find index of first transaction of type "debit"

let tran4 = transactions3.findIndex(num=> num.type === "debit");
console.log(tran4);
// 30. Find index of first transaction with amount exactly 200

let tran5 = transactions3.findIndex(num=> num.amount === 200);
console.log(tran5);
// SOME  Tasks

// Array 1 (Numbers)
const numbers4 = [12, 5, 8, 130, 44, 22, 99, 7, 15];

// 1. Check if there is any number > 100

let r1 = numbers4.some(num => num > 100);
console.log(r1);


// 2. Check if there is any even number

let r2 = numbers4.some(num => num% 2 === 0);
console.log(r2);


// 3. Check if there is any odd number



let r3 = numbers4.some(num => num %2 !==0);
console.log(r3);

// 4. Check if there is any number divisible by 7


let r4 = numbers4.some(num => num% 7 ===0);
console.log(r4);
// 5. Check if there is any prime number


// let r5 = numbers4.some(num => num > 100);
// console.log(r5);

// 6. Check if there is any number < 10
let r6 = numbers4.some(num => num < 10);
console.log(r6);

// 7. Check if there is any number multiple of 11

let r7 = numbers4.some(num => num % 11=== 0);
console.log(r7);

// 8. Check if there is any number whose square > 150

let r8 = numbers4.some(num => num * num > 150);
console.log(r8);

// 9. Check if there is any number between 20 and 50

let r9 = numbers4.some(num => num < 50&& num > 20);
console.log(r9);

// 10. Check if there is any number not divisible by 2 or 3
let r10 =  numbers4.some(num => num% 2 !== 0 || num % 3 !== 0)

console.log(r10);

// Array 2 (Products)
const products4 = [
  { name: "Laptop", price: 1000, qty: 2 },
  { name: "Phone", price: 500, qty: 5 },
  { name: "Tablet", price: 800, qty: 1 },
  { name: "Headphones", price: 200, qty: 10 }
];

// 11. Check if there is any product with price > 700
let sp1 = products4.some(num=> num.price > 700);
console.log(sp1);

// 12. Check if there is any product with qty > 5

let sp2 =  products4.some(num => num.qty > 5);
console.log(sp2)
// 13. Check if there is any product with name starting with "P"

let sp3 =  products4.some(num => num.name.toUpperCase().startsWith('p'));

console.log(sp3);

// 14. Check if there is any product with total value (price*qty) > 1000

let sp4 =  products4.some(num=> num.price * num.qty > 1000);
console.log(sp4);


// 15. Check if there is any product with name length > 6

let sp5 =  products4.some(num=> num.name.length > 6);
console.log(sp5);



// Array 3 (Students)
const student4 = [
  { name: "Aman", marks: [80, 70, 90] },
  { name: "Ravi", marks: [60, 75, 85] },
  { name: "Neha", marks: [95, 88, 92] },
  { name: "Simran", marks: [50, 60, 65] }
];

// 16. Check if any student has total marks > 250

let sp6 = student4.some((num)=> {
	let total = num.marks.reduce((acc, cv)=>{
		acc = acc+ cv;
		
	return acc
	},0)
	
	return total > 250;
});


console.log(sp6);

// 17. Check if any student has average marks < 70

let sp7 = student4.some(num=> num.marks < 70);
console.log(sp7);
// 18. Check if any student name starts with "N"

let sp8 = student4.some(num => num.name.toUpperCase().startsWith('N'))
console.log(sp8);
// 19. Check if any student scored 90 or more in any subject

let sp9 = student4.some(num=> num.marks >= 90);
console.log(sp9);


// 20. Check if any student has total marks even.


let sp10 = student4.some((num)=> {
	let total = num.marks.reduce((acc, cv)=>{
		acc = acc + cv
		return acc
	},0);
	return total % 2 === 0;
});

console.log(sp10);


// Array 4 (Words)
const words4 = ["apple", "banana", "mango", "apple", "orange", "banana", "apple"];

// 21. Check if there is any word with length > 5

let a1 = words4.some(num=> num.length > 5);
console.log(a1)


// 22. Check if there is any word starting with "b"
let a2 = words4.some(num=> num.toLowerCase().startsWith('b'));
console.log(a2)

// 23. Check if there is any duplicate word
let dup = [];
let a3 = words4.some((num)=>{
   if(dup.includes(num)){
	   return true
   }
   dup.push(num);
   
});
console.log(a3)

// 24. Check if there is any word containing letter "n"


 let a4 = words4.some(num=> num.toLowerCase().includes('n'));
console.log(a4)
// 25. Check if there is any word ending with "e"

let a5 = words4.some(num=> num.toLowerCase().endsWith('e'));
console.log(a5)


// Array 5 (Transactions)
const transactions4 = [
  { id: 1, type: "credit", amount: 1000 },
  { id: 2, type: "debit", amount: 200 },
  { id: 3, type: "credit", amount: 500 },
  { id: 4, type: "debit", amount: 300 },
  { id: 5, type: "credit", amount: 200 }
];

// 26. Check if there is any credit transaction > 400


let b1 = transactions4.some(num=> num.type === "credit" && num.amount> 400);
console.log(b1);
// 27. Check if there is any debit transaction < 300
let b2 = transactions4.some(num=> num.type === "debit" && num.amount < 300);
console.log(b2);


// 28. Check if there is any transaction with id > 3

let b3 = transactions4.some(num=> num.id > 3);
console.log(b3);
// 29. Check if there is any transaction of type "debit"


let b4 = transactions4.some(num=> num.type === "debit" )
console.log(b4);
// 30. Check if there is any transaction with amount exactly 200
let b5 = transactions4.some(num=>  num.amount === 200);
console.log(b5);

//EVERY – 30 Tasks

// Array 1 (Numbers)
const numbers5 = [12, 5, 8, 130, 44, 22, 99, 7, 15];

// 1. Check if every number > 0


let e1 = numbers5.every(num=> num > 0);
console.log(e1);


// 2. Check if every number is even

let e2 = numbers5.every(num=> num % 2=== 0);
console.log(e2);

// 3. Check if every number is odd


let e3 = numbers5.every(num=> num%2 !==0);
console.log(e3);


// 4. Check if every number < 150

let e4 = numbers5.every(num=> num < 150);
console.log(e4);

// 5. Check if every number divisible by 5

let e5 = numbers5.every(num=> num % 5 === 0);
console.log(e5);
// 6. Check if every number < 200
let e6 = numbers5.every(num=> num < 200);
console.log(e6);


// 7. Check if every number is prime
// 8. Check if every number > 10

let e7= numbers5.every(num=> num > 10);
console.log(e7);

// 9. Check if every number < 100
let e8 = numbers5.every(num=> num <  100);
console.log(e8);

// 10. Check if every number not divisible by 3

let e9 = numbers5.every(num=> num % 3 !==0);
console.log(e9);
// Array 2 (Products)
const products5 = [
  { name: "Laptop", price: 1000, qty: 2 },
  { name: "Phone", price: 500, qty: 5 },
  { name: "Tablet", price: 800, qty: 1 },
  { name: "Headphones", price: 200, qty: 10 }
];

// 11. Check if every product price > 100

let f1 = products5.every(num => num.price > 100);
console.log(f1);



// 12. Check if every product qty > 0

let f2 = products5.every(num => num.qty >0);
console.log(f2);


// 13. Check if every product name length > 3

let f3 = products5.every(num => num.name.length > 3);
console.log(f3);
// 14. Check if every product total value (price*qty) > 100

let f4 = products5.every(num => num.price* num.qty > 100);
console.log(f4);


// 15. Check if every product price < 1500

let f5 = products5.every(num => num.price > 1500);
console.log(f5);

// Array 3 (Students)
const students5 = [
  { name: "Aman", marks: [80, 70, 90] },
  { name: "Ravi", marks: [60, 75, 85] },
  { name: "Neha", marks: [95, 88, 92] },
  { name: "Simran", marks: [50, 60, 65] }
];

// 16. Check if every student total marks > 200

let g1 = students5.every(num => num.marks > 200);
console.log(g1);

// 17. Check if every student average marks > 60

let g2 = students5.every(num => num.marks > 60);

console.log(g2);

// 18. Check if every student name length > 3

let g3= students5.every(num => num.name.length > 3);

console.log(g3);
// 19. Check if every student scored < 100 in all subjects

let g4 = students5.every(num => num.marks < 100);

console.log(g4);
// 20. Check if every student total marks even


let g5 = students5.every(num => num.marks % 2 === 0);

console.log(g5);

/////////////////////////////////////////////////////////////////////////////////////////////
// Array 4 (Words)
const words5 = ["apple", "banana", "mango", "apple", "orange", "banana", "apple"];

// 21. Check if every word length > 3

let h1 = words5.every(num => num.length >3);
console.log(h1);

// 22. Check if every word contains letter "a"

let h2 = words5.every(num => num.toLowerCase().includes('a'));
console.log(h2);


// 23. Check if every word starts with a lowercase letter
let h3 = words5.every(num => num.length >3);
console.log(h3);

// 24. Check if every word ends with a vowel

let h4 = words5.every(num => num.endsWith('a')&& num.endsWith('e')&& num.endsWith('i')&& num.endsWith('o')&& num.endsWith('u'));
console.log(h4);


// 25. Check if every word is unique (true/false)





// Array 5 (Transactions)
const transactions5 = [
  { id: 1, type: "credit", amount: 1000 },
  { id: 2, type: "debit", amount: 200 },
  { id: 3, type: "credit", amount: 500 },
  { id: 4, type: "debit", amount: 300 },
  { id: 5, type: "credit", amount: 200 }
];

// 26. Check if every transaction amount > 0

let i1 = transactions5.every(num=> num.amount> 0);

console.log(i1);


// 27. Check if every credit transaction amount > 100

let i2 = transactions5.every(num=> num.amount> 100);

console.log(i2);

// 28. Check if every debit transaction amount < 500

let i3 = transactions5.every(num=> num.amount <500);

console.log(i3);
// 29. Check if every transaction type is string

let i4 = transactions5.every(num=> typeof(num) === 'string');

console.log(i4);
// 30. Check if every transaction id < 10
let i5 = transactions5.every(num=> num.id < 10);

console.log(i1);

// FILL – 30 Tasks

// Array 1 (Numbers)
const numbers6 = [12, 5, 8, 130, 44, 22, 99, 7, 15];

// 1. Fill all elements with

// 2. Fill first 3 elements with 100
// 3. Fill last 2 elements with -1
// 4. Fill elements from index 2 to 5 with 50
// 5. Fill elements from index 0 to 4 with 9
// 6. Fill elements greater than 50 with 500
// 7. Fill even index elements with 0
// 8. Fill odd index elements with -1
// 9. Fill middle 3 elements with 999
// 10. Fill all numbers divisible by 5 with 555

// Array 2 (Products)
const products6 = ["Laptop", "Phone", "Tablet", "Headphones"];

// 11. Fill all product names with "Unknown"
// 12. Fill first 2 products with "Gadget"
// 13. Fill last product with "Accessory"
// 14. Fill products from index 1 to 3 with "Device"
// 15. Fill product names starting with "P" with "PhoneItem"

// Array 3 (Students)
const students6 = ["Aman", "Ravi", "Neha", "Simran"];

// 16. Fill all student names with "Anonymous"
// 17. Fill first student name with "Student1"
// 18. Fill last student name with "Student4"
// 19. Fill middle 2 student names with "TempName"
// 20. Fill student names starting with "N" with "NStudent"

// Array 4 (Boolean Array)
const flags6 = [true, false, true, false, true];

// 21. Fill all elements with false
// 22. Fill first 2 elements with true
// 23. Fill last 2 elements with true
// 24. Fill middle element with false
// 25. Fill elements at even index with false

// Array 5 (Mixed Array)
const mixed6 = [1, "a", true, 5, "b", false, 10];

// 26. Fill all numbers with 0
// 27. Fill all strings with "x"
// 28. Fill all booleans with true
// 29. Fill first 3 elements with null
// 30. Fill last 3 elements with undefined
