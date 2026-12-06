export class Address {
  id;
  userId;
  type;
  receipientName;
  country;
  city;
  street;
  zone;
  building;
  poBox;
  phoneNumber;
  constructor(addressDetals) {
    this.id = addressDetals.id;
    this.userId = addressDetals.userId;
    this.type = addressDetals.type;
    this.receipientName = addressDetals.receipientName;
    this.country = addressDetals.country;
    this.city = addressDetals.city;
    this.street = addressDetals.street;
    this.zone = addressDetals.zone;
    this.building = addressDetals.building;
    this.poBox = addressDetals.poBox;
    this.phoneNumber = addressDetals.phoneNumber;
  }
}

let addresses = [];

loadAddresses();

function loadAddresses() {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedInUser || !loggedInUser.addresses) {
    addresses = [];
    return;
  }
  addresses = loggedInUser.addresses.map((address) => new Address(address));
}
