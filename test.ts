type Pizza = {
  id: number;
  name: string;
  price: number;
};
type Order = {
  id: number;
  name: string;
  price: number;
  status: Status;
};
type Status = "Ordered" | "Completed";
let nextOrderID = 1;
let menuID = 1;
let menu: Pizza[] = [
  {
    id: menuID++,
    name: "Burger",
    price: 10.99,
  },
  {
    id: menuID++,
    name: "Pizza",
    price: 12.99,
  },
  {
    id: menuID++,
    name: "Salad",
    price: 8.99,
  },
  { id: menuID++, name: "Sandwich", price: 9.99 },
];
let cashInRegister = 100;
let orderQueue: Order[] = [];
console.log(menu)
function addNewPizza(Pizza: string, Price: number): void {
  const item: Pizza = {
    id: menuID,
    name: Pizza,
    price: Price,
  };
  menu.push(item);
  menuID += 1;
}
addNewPizza("Bhindi", 20)
console.log(menu)
// function placeOrder(PizzaName) {
//     for (let i in menu) {
//         if (menu[i].name === PizzaName) {
//             cashInRegister += menu[i].price
//         }
//         order = {
//             "pizza": PizzaName,
//             "status": "ordered",
//         }
//         orderQueue.push(order)
//     }
//     return order
// }

function placeOrder(PizzaName: string): Order | undefined {
  const selectedPizza = menu.find((item) => item.name === PizzaName);
  if (!selectedPizza) {
    console.log("${selectedPizza} not found");
    return;
  }
  cashInRegister += selectedPizza.price;
  const order: Order = {
    id: nextOrderID,
    name: selectedPizza.name,
    price: selectedPizza.price,
    status: "Ordered",
  };
  nextOrderID += 1;
  orderQueue.push(order);
  return order;
}

function completeOrder(orderID: number): Order | undefined {
  const completedOrder = orderQueue.find((item) => item.id === orderID);
  if (!completedOrder) {
    console.log("Order not found");
    return;
  }
  completedOrder.status = "Completed";
  return completedOrder;
}

function getPizzaDetail(identifier: string | number): Pizza | undefined {
  if (typeof identifier === "string") {
    return menu.find(
      (item) => item.name.toLowerCase() === identifier.toLowerCase()
    );
  } else if (typeof identifier === "number") {
    return menu.find((item) => item.id === identifier);
  } else {
    throw new TypeError(
      "Parameter `identifier` must be either a string or a number"
    );
  }
}
