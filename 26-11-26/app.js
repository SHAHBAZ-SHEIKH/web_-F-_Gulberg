// FUnction

// function abc(){
//     console.log("helllo")
//     // document.write("<p>hello Shahabz </p>")
//    var user =  document.getElementById("userName").value
//    var course = document.getElementById("course").value
//    console.log("user ki value==>",user)
//    console.log("course ki value===>",course)
// }

// 70 kg
// 1.4

// document.write("hello World")
// document.write("<h1>Hello Bano qabil </h1>")

// var text = "JavaScript"
// text.toLocaleUpperCase()

var number = 12.67899
console.log(number.toFixed(2))

function bmi(){
    console.log("mai chal gaya ho")
    var weight = document.getElementById("userWeight").value
    var height = document.getElementById("userHeight").value
    var bmi = weight / (height ** 2)

    if(weight == "" || height == ""){
        alert("please enter a value")
    }

    if(bmi <18.5){
        console.log("Underweight")
        document.getElementById("para").innerText = "Underweight"
    }
    else if(bmi > 18.5 && bmi<24.9){
        console.log("normal")
        document.getElementById("para").innerText = "normal"
    }

    else if(bmi > 24.5 && bmi<39.9){
        console.log("over weight")
        document.getElementById("para").innerText = "over weight"

    }
    else{
        console.log("Obese")
        document.getElementById("para").innerText = "Obese"

    }

    console.log("weight===>",weight)
    console.log("height ==>",height)
    console.log("bmi ki value===>",bmi.toFixed(2))
}


function changePara(){
    console.log("true")
    document.getElementById("para").innerText = "BMI Calculator"
}