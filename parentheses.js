
import Stack from './stack.js';


// Problem Statement

// Given a string s containing just the characters "(", ")", "{", "}", "[" and "]",
// determine if the input string is valid.
// An input string is valid if:
//     Open brackets must be closed by the same type of brackets.
//     Open brackets must be closed in the correct order.
//     Every close bracket has a corresponding open bracket of the same type.

//? Input and Output
//? "()[]{}" -> true
//? "([{}])" -> true
//? "(]" -> false
//? "(()" -> false


// const stack = new Stack();
// console.log(stack)



const bracketChecker = (str) => {
    const stack = new Stack();

      const bracketMap = {
    ")": "(",
    "}": "{",
    "]": "[",
  };

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    // console.log(char);

    if(char === "(" || char === "{" || char === "[" ){
       stack.push(char) 
    }
    else if(char === ")" || char === "}" || char === "]"){
// if(stack.isEmpty() || stack.pop() !== bracketMap[(char)] ){
// return false
// }
if(stack.isEmpty()){
return false
}

      const expected = bracketMap[char];
      const got = stack.pop();

      console.log("Expected: ", expected, "Got: ", got);

      if (got !== expected) {
        return false;
      }

    }
  }
//   console.log(stack)
// return true;
return stack.isEmpty();
}
// console.log(bracketChecker("([{}])"));

console.log(bracketChecker("([{}])"));
console.log("-----------------------");
console.log(bracketChecker(")([{}])"));
console.log("-----------------------");
console.log(bracketChecker("([{})"));









// import Stack from "./Stack.js";

// // Problem Statement

// // Given a string s containing just the characters "(", ")", "{", "}", "[" and "]",
// // determine if the input string is valid.
// // An input string is valid if:
// //     Open brackets must be closed by the same type of brackets.
// //     Open brackets must be closed in the correct order.
// //     Every close bracket has a corresponding open bracket of the same type.

// //? Input and Output
// //? "()[]{}" -> true
// //? "([{}])" -> true
// //? "(]" -> false
// //? "(()" -> false

// const bracketChecker = (str) => {
//   const stack = new Stack();

//   const bracketMap = {
//     ")": "(",
//     "}": "{",
//     "]": "[",
//   };

//   for (let i = 0; i < str.length; i++) {
//     const char = str[i];

//     if (char === "(" || char === "{" || char === "[") {
//       stack.push(char);
//     } else if (char === ")" || char === "}" || char === "]") {
//       if (stack.isEmpty()) {
//         return false;
//       }

//       const expected = bracketMap[char];
//       const got = stack.pop();

//       console.log("Expected: ", expected, "Got: ", got);

//       if (got !== expected) {
//         return false;
//       }
//     }
//   }

//   return stack.isEmpty();
// };

// console.log(bracketChecker("([{}])"));
// console.log("-----------------------");
// console.log(bracketChecker(")([{}])"));
// console.log("-----------------------");
// console.log(bracketChecker("([{})"));



// chatGPT


// // ✅ import the Stack class
// import Stack from './stack.js';

// const bracketChecker = (str) => {
//   const stack = new Stack();

//   const bracketMap = {
//     ')': '(',
//     '}': '{',
//     ']': '[',
//   };

//   for (let i = 0; i < str.length; i++) {
//     const char = str[i];

//     if (char === '(' || char === '{' || char === '[') {
//       stack.push(char);
//     } 
//     else if (char === ')' || char === '}' || char === ']') {
//       if (stack.isEmpty() || stack.pop() !== bracketMap[char]) {
//         return false;
//       }
//     }
//   }

//   return stack.isEmpty();
// };

// // ✅ Test cases
// console.log(bracketChecker("()[]{}"));  // true
// console.log(bracketChecker("([{}])"));  // true
// console.log(bracketChecker("(]"));      // false
// console.log(bracketChecker("(()"));     // false











// chatGpt

// function isValid(s) {
//   const stack = [];
//   const map = { ')': '(', '}': '{', ']': '[' };

//   for (let ch of s) {
//     if (ch === '(' || ch === '{' || ch === '[') {
//       stack.push(ch);
//     } else {
//       if (stack.pop() !== map[ch]) return false;
//     }
//   }

//   return stack.length === 0;
// }

// console.log(isValid("()"));      // true
// console.log(isValid("({[]})"));  // true
// console.log(isValid("(]"));      // false
// console.log(isValid("(()"));     // false
