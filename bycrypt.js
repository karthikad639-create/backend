import bcrypt from "bcrypt";

const password="dhanu@123";

const hashedPassword=await bcrypt.hash(password,12);

const isMatch=await bcrypt.compare(
    "dhanu@123",
    hashedPassword
);

console.log("isMatch:",isMatch);