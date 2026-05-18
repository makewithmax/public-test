//this is a version of cart.js that uses OOP (Object Oriented Programming)
//Normally, javascript is a procedural language

//for functions that create objects, use this case for consistency
function Cart(localStorageKey) {
  //used localStorageKey to set and get to local storage

  const cart = {
    cartItems: undefined,

    //this is a method shortcut for
    // loadFromStorage: function() {}
    loadFromStorage() {
      this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));
      //THIS.whatever gives you the OUTER object in OOP

      if (!this.cartItems) {
        this.cartItems = [{
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 2,
          deliveryOptionId: '1'
        }, {
          productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity: 1,
          deliveryOptionId: '2'
        }];
      }
    },

    saveToStorage() {
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
    },

    addToCart(productId) {
      let matchingItem;

      this.cartItems.forEach((cartItem) => {
          if (productId === cartItem.productId) {
            matchingItem = cartItem;
          }
        });

        if (matchingItem) {
          matchingItem.quantity += 1
        } else {
          this.cartItems.push({
            productId: productId,
            quantity: 1,
            deliveryOptionId: '1'
          });
        }

        this.saveToStorage();
    },

    removeFromCart(productId) {
      const newCart = [];

      this.cartItems.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
          newCart.push(cartItem);
        };
      });

      this.cartItems = newCart;

      this.saveToStorage();
    },

    updateQuantity(productId, newQuantity) {

      this.cartItems.forEach((cartItem) => {
        if (cartItem.productId === productId) {
          cartItem.quantity = newQuantity;
          this.saveToStorage();
        };
      });
    },

    updateDeliveryOption(productId, deliveryOptionId) {
      let matchingItem;

      this.cartItems.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }
      });

      matchingItem.deliveryOptionId = deliveryOptionId;

      this.saveToStorage();
    }
  };

  return cart;

}

const cart = Cart('cart-oop');
const businessCart = Cart('cart-business');

/*
Object Oriented Programming attempts to represent the real world

The cart is an object, you can add to it and remove from it

But it seems to be just a personal choice
*/

cart.loadFromStorage();
businessCart.loadFromStorage();

//creating an entirely seperate cart (another object) is really easy
//in object oriented programming

console.log(cart);
console.log(businessCart);