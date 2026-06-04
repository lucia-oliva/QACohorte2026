describe('checkout - sauce demo', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')

        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()

        cy.url().should('include', '/inventory.html')
    })

    it('completar checkout con datos válidos', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').as('botonAgregar')
        cy.get('@botonAgregar').click()

        cy.get('.shopping_cart_badge')
            .should('be.visible')
            .and('have.text', '1')

        cy.get('.shopping_cart_link').click()

        cy.url().should('include', '/cart.html')

        cy.get('[data-test="checkout"]').click()

        cy.url().should('include', '/checkout-step-one.html')

        cy.get('[data-test="firstName"]').type('Lucia')
        cy.get('[data-test="lastName"]').type('Oliva')
        cy.get('[data-test="postalCode"]').type('5300')

        cy.get('[data-test="continue"]').click()

        cy.url().should('include', '/checkout-step-two.html')

        cy.get('[data-test="finish"]').click()

        cy.url().should('include', '/checkout-complete.html')

        cy.get('[data-test="complete-header"]')
            .should('be.visible')
            .and('have.text', 'Thank you for your order!')
    })

})