import { addToCart, cart, loadFromStorage } from '../../data/cart.js';

//test coverage is basically trying to maximize testing all possibilities

//testing possible situations for IF statements is good practice 

//so we're gonna test the addToCart function's IF statements

describe('test suite: add to cart', () => {
  it('adds an existing product to the cart', () => {
    spyOn(localStorage, 'setItem');

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
      }]);
    });
    loadFromStorage();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);
  });

  it('adds a new product to the cart', () => {
    //mocking localStorage.setItem - because it happens at the end of addToCart
    //so this will replace that method with a fake one, so it doesn't actually 
    //save any data to local storage, for testing purposes
    spyOn(localStorage, 'setItem');

    //we're creating a mock localStorage situation here
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
      //makes localStorage into an empty string, to mock it as empty
    });
    loadFromStorage();
    //reload from storage, AFTER you've mock emptied the cart using spyOn above

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);

    //this checks how many times a mocked method was called with spyOn
    //it will fail if the expected time is different
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    //BECAUSE a test can have multiple expectations
    //and a test will only pass if all expectations pass

    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
  });
});