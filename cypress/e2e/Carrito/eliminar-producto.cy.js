describe('carrito - sauce demo', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')

        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()

        cy.url().should('include', '/inventory.html')
    })

    it('eliminar un producto', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').as('botonBackpack')
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').as('botonBikeLight')

        cy.get('@botonBackpack').click()
        cy.get('@botonBikeLight').click()

        cy.get('.shopping_cart_badge')
            .should('be.visible')
            .and('have.text', '2')

        cy.get('.shopping_cart_link').click()

        cy.url().should('include', '/cart.html')

        cy.contains('Sauce Labs Backpack').should('be.visible')
        cy.contains('Sauce Labs Bike Light').should('be.visible')

        cy.get('[data-test="remove-sauce-labs-backpack"]').as('botonRemoveBackpack')
        cy.get('@botonRemoveBackpack').click()

        cy.contains('Sauce Labs Backpack').should('not.exist')

        cy.contains('Sauce Labs Bike Light').should('be.visible')

        cy.get('.shopping_cart_badge')
            .should('be.visible')
            .and('have.text', '1')
    })

})