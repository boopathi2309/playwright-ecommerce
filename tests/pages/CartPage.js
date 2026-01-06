const { expect } = require("@playwright/test");

class CartPage {
    constructor(page) {
        this.page = page;
        this.cartItem = page.locator(".inventory_item_name");
        this.checkoutBtn = page.locator("#checkout");
    }

    async verifyProductInCart(productName) {  // must match test file
        await expect(this.cartItem).toHaveText(productName);
    }

    async checkout() {
        await this.checkoutBtn.click();
    }
}

module.exports = { CartPage };
