
// var stdName = ["Shahbaz","Ayesha","Ali","Zainab","Hassan"]

// // splice--> use hota hai value add ,delete karne ke liye
// // slice-- > use hota hai value copy karne ke liye

// // splice(3)
// // index no
// // delete count
// // value add karna

// console.log("start arrays-====>",stdName)
// stdName.splice(2,3)
// console.log("After slice===>",stdName)

// stdName.splice(1,0,"Umer")
// console.log("After adding value===>",stdName)


// var arraysCopy = stdName.slice(0,2)
// // startIndex
// // endindex

// console.log("After slice===>",arraysCopy)

// FOr Loop
// repeatation of code


// console.log("Shahbaz")
// console.log("Shahbaz")
// console.log("Shahabz")


// for(var j=1; j<=100; j++){

//     console.log("hello World",j)
    
// }

// console.log("After loop")
// console.log("Hello Shahabz")
// console.log("Hello Loop")

// for(var i=1; i<=15; i++){
//     //console.log("i ki value===>",i * 4)
//     console.log("4 X ", i , "=" , i *4)
// }

// for(var i=0; i<=20; i+=3){
//     console.log(i)
// }

// for(var i=0; i<=20; i= i + 5){
//     console.log(i )
// }

// for(var i=20; i>=1; i--){
//     console.log(i)
// }

// for(var i=0; i<=5; i++){
//     console.log(i)
// }

var fruits = ["Apple", "Banana", "Mango","Graphes","Pine APple"];
//console.log(fruits.length)

// console.log(fruits)
// console.log(fruits[0])
// console.log(fruits[1])

// for(var i=0; i< fruits.length; i++){
//     console.log(fruits[i])
// }

var marks = [20,50,60,50]
var total = 0
for(var i=0; i< marks.length; i++){
    console.log(marks[i])
    total = total + marks[i]
}

console.log("Total Value===>",total)
