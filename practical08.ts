let userObject: {
  Name: string;
  marks: number;
} = {
  Name: "Shankha Mondal",
  marks: 26,
};

if (userObject.marks >= 35) {
  console.log(`Congratulation ${userObject.Name}! You passed the EXAM.`);
} else {
  console.log(`Sorry ${userObject.Name}! You failed the EXAM.`);
}
