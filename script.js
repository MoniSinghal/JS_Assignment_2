 // .. Q.1


let marks = parseInt(prompt("Enter your marks"));

switch (true) {
    case marks >= 41 && marks <= 50:
        console.log("A");
        break;

    case marks >= 31 && marks <= 40:
        console.log("B");
        break;

    case marks >= 21 && marks <= 30:
        console.log("C");
        break;

    case marks >= 11 && marks <= 20:
        console.log("D");
        break;

    case marks >= 0 && marks <= 10:
        console.log("E");
        break;

    default:
        console.log("Invalid Marks");
}


// .... Q.2 ..
let c = prompt("Enter your character ")
switch(c){
    case 'p' :
    case 'P' :    
        console.log("PrepByte");
        break ;

   case 'z' :
   case 'Z' :
    console.log("Zenith");
    break;

     case 'e' :
   case 'E' :
    console.log("Expert coder");
    break;

     case 'd' :
   case 'D' :
    console.log("Data Structure");
    break;

    default:
        console.log("invalid data");
           
}

 
 
 
 // .. Q3....
let a = 200
let b = 5
let c = 40
if(a > b && a > c){
    console.log("A is greater");
    
}else if (b>c){
    console.log("B is greater");
}else{
    console.log("C is greater");
    
}


//  .. Q.4..
let x= 5
let y = 70
let z = 10
if((x > y && x < z)|| (x>z && x<y)){
    console.log(x);
    
}
else if ((y > x && y < z)|| (y > z && y < x)){
    console.log(y);
    
}else{
    console.log(z);
    
}

//  .. Q5...

let a = 190;
if(a<90){
    console.log("Triangle is Acute");
    
}else if (a>90 && a<180){
    console.log("Triangle is Obtuse");
    
}else{
    console.log("It is not a triangle");
    
}
