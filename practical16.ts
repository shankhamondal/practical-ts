let studentData = [
  {
    name: "John",
    age: 20,
    mark: 35,
  },
  {
    name: "Babu",
    age: 22,
    mark: 25,
  },
];

const resultGenerator = (
  studentName: string,
  studentAge: number,
  studentMark: number,
) => {
  if (studentMark >= 35) {
    console.log(
      `Congratulation ${studentName}! At the age of ${studentAge}, you passed the EXAM.`,
    );
  } else {
    console.log(
      `Sorry ${studentName}! At the age of ${studentAge}, you failed the EXAM.`,
    );
  }
};

studentData.map(({ name, age, mark }) => resultGenerator(name, age, mark));
