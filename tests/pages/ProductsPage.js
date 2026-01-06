class ProductsPage {
    constructor(page){
        this.page = page;
        this.addToCartBtn = page.locator("button.btn_inventory");
        this.cartIcon = page.locator(".shopping_cart_link");
    }

    async addFirstProductToCart(){
        await this.addToCartBtn.first().click();
    }

    async goToCart(){
        await this.cartIcon.click();
    }
}

module.exports = {ProductsPage};