describe('carrito - sauce demo', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')

        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()

        cy.url().should('include', '/inventory.html')
    })

    it('agregar multiples productos', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').as('botonBackpack')
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').as('botonBikeLight')
        cy.get('[data-test="add-to-cart-sauce-labs-onesie"]').as('botonOnesie')

        cy.get('@botonBackpack').click()
        cy.get('@botonBikeLight').click()
        cy.get('@botonOnesie').click()

        cy.get('[data-test="remove-sauce-labs-backpack"]')
            .should('be.visible')
            .and('have.text', 'Remove')

        cy.get('[data-test="remove-sauce-labs-bike-light"]')
            .should('be.visible')
            .and('have.text', 'Remove')

        cy.get('[data-test="remove-sauce-labs-onesie"]')
            .should('be.visible')
            .and('have.text', 'Remove')

        cy.get('.shopping_cart_badge')
            .should('be.visible')
            .and('have.text', '3')
    })

})