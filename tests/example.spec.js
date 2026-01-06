const{test, expect}= require('@playwright/test');
const {LoginPage} = require('./pages/LoginPage');
const {ProductsPage} = require('./pages/ProductsPage');
const {CartPage} = require('./pages/CartPage');
const {CheckoutPage} = require('./pages/CheckoutPage');

test('SauceDemo E2E order', async({page})=>{
  const username = "standard_user";
  const password = "secret_sauce";
  const productName = "Sauce Labs Backpack";

  const loginPage = new LoginPage(page);
  await loginPage.goTo();
  await loginPage.login(username, password);

  const productsPage = new ProductsPage(page);
  await productsPage.addFirstProductToCart();
  await productsPage.goToCart();

  const cartPage = new CartPage(page);
  await cartPage.verifyProductInCart(productName);
  await cartPage.checkout();

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.enterCheckoutInfo("boopathi", "kk", "12345");
  await checkoutPage.finishOrder();

  const confirmation = await checkoutPage.getConfirmationText();
  expect(confirmation).toBe("Thank you for your order!");




});