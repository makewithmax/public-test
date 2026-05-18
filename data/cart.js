export let cart;
//this actually is a shortcut for cart = undefined;

loadFromStorage();
//when you import, this still runs to update the cart
// because all the code in the file that's not inside a function runs too

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart'));

  //DEFAULT CART
  //if there is nothing in localstorage it returns null
  //so the if statement below is truthy
  if (!cart) {
    cart = [{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '2'
    }];

    //this is an example of de-duplicating or normalizing data
    //you just make a smaller database that has the ID, and then you can
    //use the ID to lookup the rest of the data
  }
}

function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart(productId) {
  let matchingItem;

  //loop through cart items, check if they match current item, and if so,
  // save it in matchingItem
  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  //if you find a matching item, add 1 to quantity, if not, add item
  if (matchingItem) {
    matchingItem.quantity += 1
  } else {
    cart.push({
      productId: productId,
      quantity: 1,
      deliveryOptionId: '1'
    });
  }

  saveToStorage();
}

export function removeFromCart(productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    };
  });

  cart = newCart;

  saveToStorage();
}

export function updateQuantity(productId, newQuantity) {
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      cartItem.quantity = newQuantity;
      saveToStorage();
    };
  });
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingItem;

  //loop through cart items, check if they match current item, 
  // and if so, save it in matchingItem
  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage();
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    console.log(xhr.response);

    fun();
    //wow okay SO you pass the function that runs all the html
    //as a paremeter, and then run it at the end, after we've gotten a response
  });

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send(); //asyncronous, it will not wait for the response to come back
}