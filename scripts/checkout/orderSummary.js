import { cart, removeFromCart, updateQuantity, updateDeliveryOption } from "../../data/cart.js";
import { products, getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
//single ./ means a folder in the current folder
import { deliveryOptions, getDeliverOption } from "../../data/deliveryOptions.js";
import { renderPaymentSummary } from "./paymentSummary.js";

import { hello } from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
//this is all you need to do to import external libraries as a module!
//it has to be the ESM version
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
//this is syntax called default export
//you can see they default export it at the end of the file
//also, some libraries don't have ESM versions
//so we have to use script tags for some of them

/*  
hello();
const today = dayjs();
const deliveryDate = today.add(7, 'days');
//external library dayjs with a method called add(number, type)
console.log(deliveryDate.format('dddd, MMMM D')) 
//also has .format method

//BEST PRACTICE, TRY TO FIND AN EXTERNAL LIBRARY FIRST
//BEFORE WRITING THE CODE YOURSELF

*/

export function renderOrderSummary() {

  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    const matchingProduct = getProduct(productId);

    const deliveryOptionId = cartItem.deliveryOptionId;
    const deliveryOption = getDeliverOption(deliveryOptionId);

    const today = dayjs();
    const deliveryDate = today.add(deliveryOption.deliveryDays, 'days');
    const dateString = deliveryDate.format('dddd, MMMM D');

    cartSummaryHTML += `
    <div class="cart-item-container 
      js-cart-item-container
      js-cart-item-container-${matchingProduct.id}">
      <div class="delivery-date">
        Delivery date: ${dateString}
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${matchingProduct.image}">

        <div class="cart-item-details">
          <div class="product-name">
            ${matchingProduct.name}
          </div>
          <div class="product-price">
            ${matchingProduct.getPrice()}
          </div>
          <div class="product-quantity
            js-product-quantity-${matchingProduct.id}">
            <span>
              Quantity: <span class="quantity-label">${cartItem.quantity}</span>
            </span>
            <span class="update-quantity-link link-primary js-update-link" 
            data-product-id="${matchingProduct.id}">
              Update
            </span>
            <input class="quantity-input js-quantity-input">
            <span class="save-quantity-link link-primary js-save-link" 
            data-product-id="${matchingProduct.id}">
            Save
            </span>
            <span class="delete-quantity-link link-primary js-delete-link
              js-delete-link-${matchingProduct.id}"
              data-product-id="${matchingProduct.id}">
              Delete
            </span>
          </div>
        </div>

        <div class="delivery-options">
          <div class="delivery-options-title">
            Choose a delivery option:
          </div>
          ${deliveryOptionsHTML(matchingProduct, cartItem)}
        </div>
      </div>
    </div>
    `;
  });

  function deliveryOptionsHTML(matchingProduct, cartItem) {

    let html = '';

    deliveryOptions.forEach((deliveryOption) => {
      const today = dayjs();
      const deliveryDate = today.add(deliveryOption.deliveryDays, 'days');
      const dateString = deliveryDate.format('dddd, MMMM D');

      //good example of the TERNARY (conditional) OPERATOR instead of an if()
      const priceString = deliveryOption.priceCents === 0
        ? 'FREE'
        : `${formatCurrency(deliveryOption.priceCents)} -`;
      
      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;
      //this is crazy okay, so
      /* you created a deliveryOptionId inside cart as a reference ID for 
      the ID in deliverOptions.js so you're basically checking if they're the same
      and saving the result to a variable

      and then you use it in a TERNARY OPERATOR below as an insert!
      */
      
      html += `
        <div class="delivery-option js-delivery-option"
          data-product-id="${matchingProduct.id}"
          data-delivery-option-id="${deliveryOption.id}">
          <input type="radio" ${isChecked ? 'checked' : ''}
            class="delivery-option-input"
            name="delivery-option-${matchingProduct.id}">
          <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
              ${priceString} Shipping
            </div>
          </div>
        </div>
      `
    });

    return html;
  }

  document.querySelector('.js-order-summary')
    .innerHTML = cartSummaryHTML;

  //adds click events for DELETE link
  document.querySelectorAll('.js-delete-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const productId = link.dataset.productId;
        removeFromCart(productId);

        //VERY CLEVER
        //if you want to delete an element from generated HTML, you:
        /*
        1) tag it with a data attribute using it's ID
        2) pull it's ID
        3) find the HTML element associated with that ID on the page
        4) save it to a variable and .remove() it
        */
        
        //get the cart item container
        const container = document.querySelector(
          `.js-cart-item-container-${productId}`
        );
        //removes an element from the page
        container.remove();

        renderPaymentSummary();
      });
    });

  //adds click events for UPDATE links
  document.querySelectorAll('.js-update-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const productId = link.dataset.productId;

        //get the cart item container
        const container = document.querySelector(
          `.js-cart-item-container-${productId}`
        );
        container.classList.add('is-editing-quantity');  
      })
    });

  //adds click events for SAVE links
  document.querySelectorAll('.js-save-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const productId = link.dataset.productId;

        //get the cart item container
        const container = document.querySelector(
          `.js-cart-item-container-${productId}`
        );
        //remove editing class
        container.classList.remove('is-editing-quantity'); 

        //get new value in input
        const newQuantity = document.querySelector('.js-quantity-input').value;
        console.log(newQuantity);

        updateQuantity(productId, newQuantity);

        //update HTML quantity on the item
        document.querySelector('.quantity-label').innerHTML = newQuantity;

      })
      
    });

  document.querySelectorAll('.js-delivery-option')
    .forEach((element) => {
      element.addEventListener('click', () => {
        //shorthand property for making individual variables with the same names
        const {productId, deliveryOptionId} = element.dataset;
        updateDeliveryOption(productId, deliveryOptionId);
        renderOrderSummary();
        renderPaymentSummary();
      })
    });
}
//yo hold on, you just put all your code into one function
// and then ran it every time you made a change
//and that's RECURSION - wow that's simple
//it's just running a function again inside itself