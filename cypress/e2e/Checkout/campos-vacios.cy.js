
describe('checkout - sauce demo', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')

        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()

        cy.url().should('include', '/inventory.html')
    })

    it('checkout sin completar campos obligatorios', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').as('botonAgregar')
        cy.get('@botonAgregar').click()

        cy.get('.shopping_cart_badge')
            .should('be.visible')
            .and('have.text', '1')

        cy.get('.shopping_cart_link').click()

        cy.url().should('include', '/cart.html')

        cy.get('[data-test="checkout"]').click()

        cy.url().should('include', '/checkout-step-one.html')

        cy.get('[data-test="continue"]').click()

        cy.get('[data-test="error"]')
            .should('be.visible')
            .and('contain', 'First Name is required')

        cy.url().should('include', '/checkout-step-one.html')
    })

})