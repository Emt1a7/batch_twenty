import  ClassOne  from "./classOne.js"
const classOne = new ClassOne();

export class Calculator {
    calculation(dataOne, dataTwo, type){
        let result = "";
        if(type == "sum"){
            result = classOne.sum(dataOne, dataTwo)
            console.log(`Result of ${type} is ${result}`)
        }
        else if(type == "sub"){
            result = classOne.sub(dataOne, dataTwo)
            console.log(`Result of ${type} is ${result}`)
        }
        else{
            console.log(`Enter valid data`)
        }

    }
    
}

const calObj = new Calculator;
calObj.calculation(10,5,"sum");
calObj.calculation(10,5,"sub");