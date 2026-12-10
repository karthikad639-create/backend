import { add, subtract, multiply, divide } from "../utils/calculator.js";

//Group related test cases
describe("Calculator Tests",()=>{

    //Test addition 
    test("should add two numbers",() =>{
        expect(add(10,20)).toBe(30);
    });

    //Test subtraction
    test("should subtract two numbers",() =>{
        expect(subtract(20,10)).toBe(10);
    });

    //Test multiplication
    test("should multiply two numbers",() =>{
        expect(multiply(5,4)).toBe(20);
    });

    //Test division
    test("should divide two numbers",() =>{
        expect(divide(20,4)).toBe(5);
    });
});