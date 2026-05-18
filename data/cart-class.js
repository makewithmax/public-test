//doing the same thing as in cart-oop, but with a class
// a class is an object creator
class Cart {
  cartItems; //PUBLIC property, it can be accessed anywhere
  #localStorageKey; //PRIVATE property, can only be accessed inside the class
  //declaring variables as undefined, as properties (like in an object)

  //you can set PRIVATE PROPERTIES by adding a HASH in front of them
  //so it CANNOT be accessed outside the class

  //a constructor is basically setup code for using a class
  //every time we generate an object it will run the code in the constructor
  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  }
  //constructor has parameters that you input into 
  // the class itself when you create a new instance

  //the method HAS to be named constructor
  //don't RETURN something from a constructor

  #loadFromStorage() { //private method!! can only be accessed inside the class
      this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));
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
    } //no comma or semicolon at the end of class methods

  saveToStorage() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  }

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
  }

  removeFromCart(productId) {
    const newCart = [];

    this.cartItems.forEach((cartItem) => {
      if (cartItem.productId !== productId) {
        newCart.push(cartItem);
      };
    });

    this.cartItems = newCart;

    this.saveToStorage();
  }

  updateQuantity(productId, newQuantity) {

    this.cartItems.forEach((cartItem) => {
      if (cartItem.productId === productId) {
        cartItem.quantity = newQuantity;
        this.saveToStorage();
      };
    });
  }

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
}

const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');
//this is how you generate an object using a class
//it's called creating an INSTANCE of a class

//cart.#localStorageKey = 'test';
//can't access or change it because it's private


console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart);
//instanceof checks if businessCart was an instance of Cart

//CLASSES are cleaner, and look like the objects they create
//CLASSES also have extra features, like CONSTRUCTORS, Private properties/methods
//they're just better ways to generate objects in OOP



