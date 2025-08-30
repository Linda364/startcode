const person = {
  name: { firstName: "Sok", lastName: "Dara" },
  age: 25,
  address: { city: "Phnom Penh", country: "Cambodia" }
};
// TODO: Use object destructuring to extract firstName, lastName, city
  const { name:{ firstName,lastName},age, address:{city,country}}=person;

console.log(firstName); // "Sok"
console.log(lastName);  // "Dara"
console.log(city);      // "Phnom Penh"
