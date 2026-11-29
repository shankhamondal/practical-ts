let discount: number = 10;
let laptop: number = 70000;
let headPhone: number = 2500;
let speaker: number = 1500;

console.log(`Flat Discount Rate: ${discount}%`);
console.log(
  `Laptop: ${laptop}/- (Discount: ${(laptop * discount) / 100}/-) = ${laptop - (laptop * discount) / 100}`,
);
console.log(
  `Headphone: ${headPhone}/- (Discount: ${(headPhone * discount) / 100}/-) = ${headPhone - (headPhone * discount) / 100}`,
);
console.log(
  `Speaker: ${speaker}/- (Discount: ${(speaker * discount) / 100}/-) = ${speaker - (speaker * discount) / 100}`,
);
