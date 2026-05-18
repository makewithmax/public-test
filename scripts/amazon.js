import { cart, addToCart } from '../data/cart.js';
//pulls cart variable from other file -- ..leaves current folder first
//and you can rename it! so you can use the same variable name in different files
import { products, loadProducts } from '../data/products.js';
import { formatCurrency } from './utils/money.js';

/*
ANOTHER REALLY COOL WAY TO DO IMPORTS IS WITH THIS:
import * as nameYouMakeUp from '../data/cart.js'

it imports everything as an object, 
so you can access variables and functions like above, but with dot notation

nameYouMakeUp.cart; // value as a property
nameYouMakeUp.addToCart('id'); / function as a method
*/

loadProducts(renderProductsGrid);
//load a function as a paremeter to run it at the end
//NO PARENTHESES 
//this is A CALLBACK - giving it a function to call back in the future

function renderProductsGrid() {

  let productsHTML = '';

  products.forEach((product) => {
    //accumulator pattern for all the HTML for each element we generate as we iterate through products.js products
    productsHTML += `
      <div class="product-container">
        <div class="product-image-container">
          <img class="product-image"
            src="${product.image}">
        </div>

        <div class="product-name limit-text-to-2-lines">
          ${product.name}
        </div>

        <div class="product-rating-container">
          <img class="product-rating-stars"
            src="${product.getStarsUrl()}">
          <div class="product-rating-count link-primary">
            ${product.rating.count}
          </div>
        </div>

        <div class="product-price">
          ${product.getPrice()}
        </div>

        <div class="product-quantity-container">
          <select>
            <option selected value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>

        ${product.extraInfoHTML()}

        <div class="product-spacer"></div>

        <div class="added-to-cart js-added-to-cart-${product.id}">
          <img src="images/icons/checkmark.png">
          Added
        </div>

        <button class="add-to-cart-button button-primary js-add-to-cart"
        data-product-id="${product.id}">
          Add to Cart
        </button>
      </div>
    `;

  })

  document.querySelector('.js-products-grid')
    .innerHTML = productsHTML;



  function showAddedNotif(productId) {
    //MAKES ADDED NOTIFICATION VISIBLE
      document.querySelector(`.js-added-to-cart-${productId}`)
        .classList.add("added-to-cart-visible")

      setTimeout(() => {
        document.querySelector(`.js-added-to-cart-${productId}`)
        .classList.remove("added-to-cart-visible")
      }, 2000)
  }

  //we're keeping this here, instead of moving it to cart.js,
  //because it deals with updating the HTML
  function updateCartQuantity() {
    //calculate quantity of cart
      let cartQuantity = 0;

      cart.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
      })

      //saves cartQuantity to the cart element in the top right
      document.querySelector('.js-cart-quantity')
        .innerHTML = cartQuantity;
  }

  //add event listeners to each button
  document.querySelectorAll('.js-add-to-cart')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const productId = button.dataset.productId;

        addToCart(productId);
        updateCartQuantity();
        showAddedNotif(productId);

        //jesus fucking christ, okay
        /*
        SO
        you have to add a data- attribute to the HTML element 
        if you want to be able to pull data from it

        that way, when you're looping through each element with forEach, 
        you can pull individual pieces of data with .dataset

        dataset pulls the given piece of data like an object, 
        so you can get more specific shit via the dot notation dataset.productName

        but the NAME OF THOSE DATA BITS is converted from kebab-case to camelCase, 
        so keep that in mind when calling them
        */

        

        
        
      });
  });
}