// TODO: Use destructuring in function parameters with default values
   const createUser = ({name="Anonym",age=18,role="guest"}={}) => {
  // your code here
    return `User:${name},Age:${age},Role:${role}`;
      
};

console.log(createUser({ name: "Dara", age: 25, role: "admin" }));
// "User: Dara, Age: 25, Role: admin"

console.log(createUser({ name: "Sok", age: 20 }));
// "User: Sok, Age: 20, Role: guest"
