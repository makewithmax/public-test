import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
//import '../data/cart-class.js';
//this is a different type of import that just runs
//all the code inside a given file, instead of importing specific parts
//import '../data/backend-practice.js';
import { loadProducts, loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";

//ASYNC makes a function RETURN A PROMISE
//it's a shortcut for returning a promise inside a function
async function loadPage() {
  //for ASYNC, if there's any code that might throw an error, put it in try {}
  try {
    //throw 'error1'; //this manually creates an error, sends value to catch

    await loadProductsFetch();
    //AWAIT is HUGE it lets you write async code as normal ass fucking code
    //so it waits for loadProductsFetch to finish before moving to the next line
    //you can only use await inside an async function

    const value = await new Promise((resolve, reject) => {
      //throw 'error2'; //errors, and sends value to catch

      //resolve() returns it's contents, so you can save it in
      //a variable like above
      loadCart(() => {
        //reject('error3'); //this is a FUTURE error, it happens AFTER the promise
        //and sends the info to catch {}
        //basically, an async error, the other two errors are syncronous
        resolve('value3');
      });
    });
  } catch (error) {
    //you run the code here if you experience an error in try {}
    console.log('Unexpected error. Please try again later.');
    console.log(error); //more data about the error
  }

  /* TRY / CATCH IS REALLY COOL
  you can use it anywhere, to plan for errors, not just in async
  and if you do experience an error in try {} - it will skip the rest
  of the code in try {} after the error, and go immediately to
  catch {} */
  

  renderOrderSummary();
  renderPaymentSummary();

  //return 'value2'; //this gets converted to resolve()'s usual function
  //so it gets passed into then's arrow parameter, and passed to the next step
}
loadPage()

/*
Promise.all([

  loadProductsFetch(), //this returns a promise, so it works with promise.all
  //and it replaces the commented code down below

  
  new Promise((resolve) => {
    loadProducts(() => {
      resolve('value1'); //inside a promise.all,
      // this is added to an array
    });
  }),
  

  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  })
]).then((values) => { //values param pulls array of 
  // all previous resolve parameters
  console.log(values);
  renderOrderSummary();
  renderPaymentSummary();
});
*/

//BELOW IS AN ITERATIVE METHOD OF STEPS
//each step waits for the previous one to finish before moving on
//ABOVE IS PROMISE.ALL, IT RUNS ALL THE PROMISES AT THE SAME TIME
//and waits for all of them to finish together
/*
new Promise((resolve) => {
  loadProducts(() => {
    resolve('value1'); //you can give resolve a value
    //and this passes the value on to then's parameter
    //so you can use it in the next step
  });

}).then((value) => {
  console.log(value);

  return new Promise((resolve) => {
    //you can do another promise as a next step in then()
    loadCart(() => {
      resolve();
    });
  });

}).then(() => {
  renderOrderSummary();
  renderPaymentSummary();
}); */
//Promise is a built-in class that needs a function
//it's designed to work with asyncronous code
//resolve is a function that works like done() in Jasmine
//it lets you wait until the async code is finished

//this is basically a series of force-synced steps^^^

//Promise RUNS A SEPARATE CODE SEQUENCE from the regular code
//and that lets you do multiple things at the same time
/*
loadProducts(() => {
  loadCart(() => {
    renderOrderSummary();
    renderPaymentSummary();
  });
}); */
//you can pass in arrow functions too, so you 
//can always load products first

//if you are using a backend you have to load
//  the responses, and use a callback to run the rest of your code
//but callbacks GET NESTED like crazy, so use Promises

