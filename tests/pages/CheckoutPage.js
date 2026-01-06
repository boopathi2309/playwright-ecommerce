class CheckoutPage {
    constructor(page){
        this.page = page
        this.firstNameInput = page.locator("#first-name");
        this.lastNameInput = page.locator("#last-name");
        this.postalCodeInput = page.locator("#postal-code");
        this.continueBtn = page.locator("#continue");
        this.finishBth = page.locator("#finish");
        this.confirmationText = page.locator(".complete-header");

    }

    async enterCheckoutInfo(firstName , lastName , postalcode){
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalcode);
        await this.continueBtn.click();
    }

    async finishOrder(){
        await this.finishBth.click();
    }

    async getConfirmationText(){
        return await this.confirmationText.textContent();
    }
} 
module.exports = {CheckoutPage};