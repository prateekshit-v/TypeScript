let myName: string = "Bob";
let myAge: number = 4;
let isStudent: boolean = true;
type Address = {
  street: string;
  city: string;
  country: string;
};
type Person = {
  name: string;
  age: number;
  isStudent: boolean;
  address?: Address;
};
let person1: Person = {
  name: "Lisa",
  age: 12,
  isStudent: false,
};
let person2: Person = {
  name: "Doe",
  age: 43,
  isStudent: true,
};

type User = {
  id: number;
  username: string;
  role: UserRole;
};

type UserRole = "admin" | "member" | "guest";
// let user: UserRole = "guest"

let person: Person[] = [person1, person2];
let nextID: number = 1;

const users: User[] = [
  { id: nextID++, username: "Doe", role: "admin" },
  { id: nextID++, username: "Joe", role: "member" },
  { id: nextID++, username: "Moe", role: "guest" },
  { id: nextID++, username: "Loe", role: "admin" },
];

function updateUser(id: any, updates: any) {
  let data: any;
  if (typeof id === "number") {
    data = users.find((user) => user.id === id);
    for (let i in updates) {
      data[i] = updates[i];
    }
  }
}

updateUser(1, { username: "Adam" });
updateUser(4, { role: "member" });
// updateUser({id: 4}, username: "Moe")
console.log(users);

function addNewUser(newUser: Omit<User, "id">): User {
  // let username: string | undefined;
  // let role: UserRole | undefined;
  // for (let i in newUser) {
  //   if (i === "username") {
  //     username = newUser[i];
  //   } else if (i === "role") {
  //     role = newUser[i];
  //   }
  // }
  // if (!username || !role) {
  //   throw new Error("Username and role are required.");
  // }
  // const user: User = {
  //   id: nextID++,
  //   username: username,
  //   role: role,
  // };
  // return user;

  const user: User = {
    id: nextID++,
    ...newUser,
  };
  users.push(user);
  return user;
}

console.log(addNewUser({ username: "Joe", role: "member" }));
