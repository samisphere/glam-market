import { Address } from "./user_address.js";

class User {
  id;
  fullName;
  email;
  password;
  passwordChangedAt;
  address;
  orders;

  constructor(userDetails) {
    this.id =
      userDetails.id || `#${crypto.randomUUID().slice(0, 5).toUpperCase()}`;
    this.fullName = userDetails.fullName;
    this.email = userDetails.email;
    this.password = userDetails.password;
    this.passwordChangedAt = userDetails.passwordChangedAt || null;
    this.address = userDetails.address || [];
    this.orders = userDetails.orders || [];
  }

  getFirstName() {
    const [firstName, lastName] = this.fullName.split(" ");
    return firstName.charAt(0).toUpperCase() + firstName.slice(1);
  }
  getFullName() {
    const [firstName, lastName] = this.fullName.split(" ");
    if (!lastName) {
      return firstName.charAt(0).toUpperCase() + firstName.slice(1);
    } else {
      return `${firstName.charAt(0).toUpperCase() + firstName.slice(1)} ${lastName.charAt(0).toUpperCase() + lastName.slice(1)}`;
    }
  }
  getEmail() {
    return this.email;
  }
  setFullName(fullname) {
    this.fullName = fullname;
  }
  setEmail(email) {
    this.email = email;
  }
  addAddress(addressDetails) {
    if (this.address.length >= 5) {
      console.log("Maximum of 5 addresses allowed!");
      return;
    }
    const newAddress = new Address({
      ...addressDetails,
      id: this.address.length + 1,
      userId: this.id,
    });

    this.address.push(newAddress);
    saveToStorage();
  }
  removeAddress(addressId) {
    this.address = this.address.filter((address) => address.id !== addressId);
    saveToStorage();
  }
  updateUserPassword(newPassword) {
    this.password = newPassword;
    this.passwordChangedAt = new Date().toISOString();
    saveToStorage();
  }
}
let users = [];
loadUsers();
function loadUsers() {
  users = JSON.parse(localStorage.getItem("users")) || [
    {
      id: `#${crypto.randomUUID().toUpperCase()}`,
      fullName: "Samia Hasan",
      email: "raisa@gmail.com",
      password: "1234Raisa",
      passwordChangedAt: null,
      address: {
        address: [],
      },
      orders: {
        order: [],
      },
    },
  ];
  users = users.map((user) => new User(user));
}

function saveToStorage() {
  localStorage.setItem("users", JSON.stringify(users));
}
export function getUsers() {
  return users;
}
export function getUser(email, password) {
  const matchingUser = users.find((user) => {
    return email === user.email && password === user.password;
  });
  return matchingUser;
}
export function addUser(user) {
  users.push({
    id: `#${crypto.randomUUID().toUpperCase()}`,
    fullName: user.fullName,
    email: user.email,
    password: user.password,
    address: [],
    orders: [],
  });
  saveToStorage();
}
export function updateUser(user, fullName, email) {
  user.setFullName(fullName);
  user.setEmail(email);
  saveToStorage();
}
export function deleteUser(user) {
  const newUsers = [];
  users.forEach((matchedUser) => {
    if (matchedUser.id !== user.id) {
      newUsers.push(matchedUser);
    }
  });
  users = newUsers;
  saveToStorage();
}
