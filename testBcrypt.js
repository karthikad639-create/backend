import bcrypt from "bcrypt";
const password="dhanu@123";
const hashPassword=await bcrypt.hash(password,12);


console.log("Original:",password);
console.log("Hashed:",hashPassword);