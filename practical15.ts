let discountRate: number = 20;
let productData = [
  {
    Name: "Laptop",
    price: 30000,
  },
  {
    Name: "Headphone",
    price: 2500,
  },
  {
    Name: "Speaker",
    price: 1500,
  },
];
const discountCalculator = (
  discount: number,
  productName: string,
  productPrice: number,
) => {
  let discountPrice = (productPrice * discount) / 100;
  console.log(
    `${productName}: ${productPrice}/- (Discount:-${discountPrice}/-) = ${productPrice - discountPrice}/-`,
  );
};

console.log(`Flat Discount Rate:${discountRate}% `);

productData.map(({ Name, price }) =>
  discountCalculator(discountRate, Name, price),
);
