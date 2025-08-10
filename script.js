// // question 1

// let array = [[], [], []];

// // question2

// const array2 = [["0123"], ["1012"], ["2101"]];

// document.write(array2 + "<br>");

// //  question3

// for (let i = 1; i <= 10; i++) {
//     document.write(i + "<br>");
// }

// // question4

// let mult=Number(prompt("Enter a number to show its multiplication table"))
// let mult2 = Number(prompt("Enter length multiplication table"))

// for (let i = mult; i <= mult2; i++) {
//   document.write(`${mult} * ${i} = ${mult * i } <br>`)
// }

// // question5

// let fruitsArray= ["apple","banana","mango","orange","strawberry"]
// for (let i = 0; i <= fruitsArray.length ; i++){
//     document.write(` ${fruitsArray[i]}<br>`)
//   }
// for (let i = 0; i <= fruitsArray[i].length ; i++){
//   document.write(` Element at index ${i} is ${fruitsArray[i]}<br>`)
//   }

// // question 6
// //  part a
// document.write("counting")
// for (let i = 1 ; i <= 15; i++){
//   document.write( ` ${i} ,`)
// }
// // part b
// document.write("reverse counting")

// for (let i =10; i>=0 ; i--){
// document.write(`${i} `)
// }

// //  part c /d
// document.write("even and odd")

// for (let i = 0 ; i <= 20; i++){
// if(i%2 == 0 ){
//   document.write( i +"even, ")
// }else{
//   console.log( i + "odd, ")
// }
// }
// // part e

// document.write("series")

// for (let i = 0 ; i <= 20 ; i++){
//   if(i%2 == 0 ){
//   document.write( i +"k, ")
// }else{
//   console.log( i + "odd, ")
// }
// }

// // question 7

// let bakary= ["cake","browine","cookie", "chips", "patties"]
// let user = prompt("what do you like to eat?")
// if ( bakary.includes(user)){
// document.write("item avaiable")
// }else{
//   document.write("sorry we do want have  " + user)
// }

// // question 8

// let numbers= [29,28,49,59,69.5]
// let largenum= Math.max(...numbers)
// document.write(`Array items ${numbers}<br>`)
// document.write(`The largest number in the array is ${largenum}`)

// // question 9
// let number= [29,28,49,59,69.5]
// let smallnum= Math.min(...number)
// document.write(`Array items ${number}<br>`)
// document.write(`The smallest number in the array is ${smallnum}`)

// // question 10


// for (let i = 1; i <= 100; i++) {
//   if (i % 5 == 0 ) {
//     document.write(`${i} `);
//   } else {
//     console.log("not odd");
//   }
// }


// chapter 21-25
// QQUESTION 1
// const FirstName= prompt("Enter your FirstName")
// const LastName= prompt("Enter your LasttName")


// const fullName = FirstName + LastName
// document.write(`Hello! welcome ${fullName}`)

// QUESTION 2

// const favMobile= prompt("What is your favorite mobile phone model")
// const inputLength = favMobile.length
// document.write(`My favorite phone is : ${favMobile} <br> length of string : ${inputLength}`)

// QueSTION 3

// const indexLetter = "pakistani"
// const indexLength = indexLetter.indexOf('n')
// document.write(`String ${indexLetter} <br> Index of "n" : ${indexLength}`)

// QUESTION 4

// const lastIndex= "Hello WorLd"
// const Letter = lastIndex.indexOf("L")
// document.write(`string : Hello World <br> Last index of "l" ${Letter}`)

// QUESTION 5

// const indexLetter = "pakistani"
// const indexLength = indexLetter.charAt(3)
// document.write(`String ${indexLetter} <br> Character at index 3 : ${indexLength}`)

// QUESTION 7

// const hyder = "Hyderabad"
// const islam = hyder.replace("Hyderabad" ,"Islamabad")

// document.write(`City : ${hyder} <br> After replacement : ${islam}`)

// QUESTION 8

// var message = "Ali and sami are bestfriends. They paly cricket and football together.";
// var newMessage = message.replace(/and/g, '&');   ///.../: This syntax defines a regular expression literal.
// //g: This is the global flag — it tells JavaScript to replace all occurrences of the pattern, not just the first one.

// document.write(`Original Message : ${message} <br> After replacement : ${newMessage}`);

// QUESTION 9

// let string = "472"
// let  stringType = typeof string;
// let number = parseInt(string);
// let numberType = typeof number
// document.write(`Value :472 <br> Type: ${stringType} <br> Value 472 <br> Type : ${numberType}`)

// QUESTION 10

// let userInput = prompt("Enter a word")
// let upperCase = userInput.toUpperCase()

// document.write(`User input : ${userInput} <br> Upper case : ${upperCase}`)

// QUESTION 11

//let userInput1 = prompt("Enter a word");
//let titleCase = userInput1.charAt(0).toUpperCase() + userInput1.slice(1).toLowerCase(); 
//charAt() is a string method that returns the character at a specific index in a string.
//document.write(`User Input : ${userInput1} <br> Title Case : ${titleCase}`);


// QUESTION 12

// let number1 = 35.36
// let math =number1 * 100
// document.write(`Number : ${number1} <br> Result : ${math}`)

// QUESTION 13

// let userInput2= prompt("Enter your name")
// if(userInput2.includes('@') || userInput2.includes(',') || userInput2.includes('.') || userInput2.includes('!')){
//     alert("Please enter a valid username. Characters like @ . , ! are not allowed.");
// }else{
//     document.write(`Hello, ${username}!`);
// }


// QUESTION14

// let userInput3 = prompt("what do you want from our bakery?").toLowerCase()

// let array  = ["cake", "apple pie","cookie", "chips", "patties"]
 
// if (array.includes(userInput3)){
//     document.write(`We have ${userInput3} in our bakery.`);
// }else{
//     document.write(`Sorry, we don't have ${userInput3} at the moment.`);
// }

// QUESTION 15

// let password  = prompt("Enter your password")
// let length = password.length < 6
// let StartWithNumber = !isNaN(password.charAt(0))
// let letter= /[a-zA-z]/.test(password)
// let Numbers= /[0-9]/.test(password)

// if (length || StartWithNumber || !letter || !Numbers){
//    alert("Invalid password:\n- Must be at least 6 characters\n- Cannot start with a number\n- Must contain both letters and numbers");
// } else {
//     document.write(`Your password is: ${password}`);
// }


// QUESTION 16

// let array1 = []
// let university = "University of Karachi"
// let method=university.split(array1)
// document.write(method)


// QUESTION 17


// let userInput4= "Pakistan"
// let lastCharacter = userInput4.slice(7)
// document.write(lastCharacter)

// QUESTION18

// let text = "The quick brown fox jumps over the  lazy dog"
// let match= text.match(/the/gi);
// let countNumber= match ? match.length : 0 

// document.write(text + `<br>`+ `There are ${countNumber} occurrence(s) of word 'the`)