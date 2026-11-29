let userObject: {
  name: string;
  marks: number;
} = {
  name: "Shankha Mondal",
  marks: 26,
};

if (userObject.marks >= 35) {
  console.log(`Congratulation ${userObject.name}! You passed the EXAM.`);
} else {
  console.log(`Sorry ${userObject.name}! You failed the EXAM.`);
}
