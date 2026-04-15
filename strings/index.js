// Basic String Methods

// 1. length

// let res ="Hello Javascript"
// console.log(res.length)

// 2. toUpperCase() and toLowerCase()

// console.log(res.toUpperCase())
// console.log(res.toLowerCase())

// 3. indexOf() and lastIndexOf()

// console.log(res.indexOf("a"))
// console.log(res.lastIndexOf("a"))

// 4. slice() and substring()

// console.log(res.slice(1,5))   
// negative values are treated as length of the string + negative value
// console.log(res.substring(0,5))  
 // negative values are treated as 0


// 5. includes() and startsWith() and endsWith()

// console.log(res.includes("Java"))
// console.log(res.startsWith("Hello"))
// console.log(res.endsWith("Script"))


// 6. trim() and trimStart() and trimEnd()

// let str = "   Hello World   "
// console.log(str.trim())
// console.log(str.trimStart())
// console.log(str.trimEnd())

// 7. split() and join()

// let str = "Hello World"
// let arr = str.split(" ")
// console.log(arr)
// console.log(arr.join("-"))

// 8. replace() and replaceAll()

// let str = "Hello World Hello"
// console.log(str.replace("Hello", "Hi"))
// console.log(str.replaceAll("Hello", "Hi"))

// 9. charAt() and charCodeAt()

// let str = "Hello"
// console.log(str.charAt(1)) // e
// console.log(str.charCodeAt(1)) // 101

// 10. repeat()

// let str = "Hello "
// console.log(str.repeat(3)) // Hello Hello Hello

// 11. padStart() and padEnd()
// let str = "5"
// console.log(str.padStart(3, "0")) // 005
// console.log(str.padEnd(3, "0")) // 500


// 12. template literals

// let name = "Ram"
// let age = 25
// console.log(`My name is ${name} and I am ${age} years old.`)



// 13. String interpolation

// let a = 5
// let b = 10
// console.log(`The sum of ${a} and ${b} is ${a + b}.`)


// 14. String concatenation

// let str1 = "Hello"
// let str2 = "World"
// console.log(str1 + " " + str2) // Hello World


// interview question: Reverse a string (without using built-in methods)

// question 1:(Easy level problems)

// function reverseString(str) {

//   let reversed = ""

//   for(let i=str.length -1; i>=0; i--){
//     reversed += str[i]
//   }
//   return reversed
// }

// console.log(reverseString("Hello World")) // dlroW olleH



// build in method

// function reverseString(str) {
//   return str.split("").reverse().join("")
// }
// console.log(reverseString("Hello World")) // dlroW olleH





// question 2 check string it palindrome or not

// function palindrome(str){
//   let res=""
//   for(let i=str.length-1; i>=0; i--){
//     res += str[i]
//   }
//     if(str===res){
//       console.log("It's palindrome")
//     }
//     else{
//       console.log('Not Palindrome')
//     }
// }
// palindrome('mark')


// inbuid methods

// function palindrome(str) {
//   let result= str.split("").reverse().join("")

//   if(result===str){
//     console.log('palindrome')
//   }
//   else{
//     console.log('not palindrome')
//   }
// }
// palindrome('level')


// captlize the first letter in string

function captlizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
  // console.log(str.slice(1))
}
  
console.log(captlizeFirst('ramdeveloper bs'))
// captlizeFirst('ramdeveloper')