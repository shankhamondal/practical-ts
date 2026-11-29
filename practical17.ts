let userObject: {
  fullName: string;
  age: number;
  gender: string;
  phoneNumber: string;
} = {
  fullName: "Shankha Mondal",
  age: 20,
  gender: "Male",
  phoneNumber: "9749025576",
};

let delayTime: number = 2000;
console.log(`Your details will be shawn in ${delayTime / 1000} seconds.`);
console.log("----------------------------------------");

setTimeout(() => {
  console.log(`Full Name : ${userObject.fullName}`);
  console.log(`Age : ${userObject.age}`);
  console.log(`Gender : ${userObject.gender}`);
  console.log(`Phone Number : ${userObject.phoneNumber}`);
}, delayTime);
