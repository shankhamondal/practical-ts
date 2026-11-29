function normalFunction(userName: string) {
  console.log(`Hello ${userName} from Normal Function`);
}

normalFunction("Babu");

const arrowFunction = (userName: string) => {
  console.log(`Hello ${userName} from Arrow Function`);
};

arrowFunction("Babu");
