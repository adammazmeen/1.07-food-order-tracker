class Order {
  constructor(food, quantity) {
    this.food = food;
    this.quantity = quantity;
  }
}

const foodOrders = [];

function addOrder() {
  const foodInput = document.getElementById('food');
  const quantityInput = document.getElementById('quantity');
  const food = foodInput.value;
  const quantity = parseInt(quantityInput.value);
  const message = document.getElementById('message');

  if (!food || !quantity || quantity < 1 || quantity > 10) {
    message.textContent =
      'Please enter a food name and a quantity between 1 and 10!';
    return;
  }

  const foodOrder = new Order(food, quantity);
  foodOrders.push(foodOrder);
  message.textContent = `Added ${quantity} orders of ${food} to the list!`;
  foodInput.value = '';
  quantityInput.value = '';
  reloadOrders();
}

function reloadOrders() {
  const foodList = document.getElementById('foodOrders').tBodies[0];
  foodList.innerHTML = '';

  for (const foodOrder of foodOrders) {
    const row = document.createElement('tr');
    row.innerHTML = `
    <td>${foodOrder.food}</td>
    <td>${foodOrder.quantity}</td>
    `;
    foodList.appendChild(row);
  }
}
