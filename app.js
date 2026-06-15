// let name = "Mohtadi";
// if (name=='Mohtadi'){
//     console.log('Bad')
// }
// else {
//     console.log('Good')
// }
// function add(a,b){
//     return a+b;
// }
// console.log(add(5,10));

// function sampleloop(a){
//     for( let a=0;a<=5;a++){
//         console.log(a);
//     }

// }
// sampleloop(5);

// const mahir = ()=>{
//     console.log('Hello World');
// }
// mahir();

// const subtract=(a,b)=>{
//     return a-b;
// }

// let x=subtract(10,5);
// console.log(x);

// function rock_paper_scissor(p1,p2){
//     console.log("All in small letters");
//     p1= prompt("Enter your choice:");
//     p2= prompt("Enter your choice:");
//     if (p1 !=="rock" && p1 !=="paper" && p1!=="scissor"){
//         console.log("Invalid input")
//     }
//     if (!["rock","paper","scissor"].includes(p2)){
//         console.log("Invalid choice")
//     }

//     if ((p1==="rock" && p2==="scissor") || (p1==="paper" && p2==="rock") || (p1==="scissor" && p2==="paper")){
//         console.log("Player 1 win");

//     }
//     else if (p1===p2){
//         console.log("Draw")
//     }
//     else{
//         console.log("Player 2 wins")

//     }
// }

// let nums= [1,2,3,4,5];
// x= nums.includes(4);
// console.log(x);

let nums = [1,2,3,4,5,7,8,9,10];
let new_nums= nums.filter(num=> num % 2==0);
console.log(new_nums);

var sq_num = 5;
console.log(sq_num);
sq_num= "Ma";
console.log(sq_num);

function square(a){
    let l= a.length;
    for( let i=0;i<l;i++){
        a[i]=a[i]*a[i]
    }
    return a;

}

console.log(square([1,2,3,4]));