// const arrayData = [
//     {
//         name: "Emtiaz",
//         roll: 1,
//     },
//     {
//         name: "Farhan",
//         roll: 2,
//     }
// ];

// for(let index in arrayData){
//     console.log(index)
// }
import {evenOdd} from "./fifth.js";
const arrayData = [1, "data_2", "hello", "hello2", "ostad", 3 ];

for (let data of arrayData){
    if(typeof data === "string"){
        console.log(`${data} is a string`)
    }
    else if (typeof data === "number"){
        console.log(`${data} is a number`)
    }
    else{
        console.log(`unable to identify the type of ${data}`)
    }
}