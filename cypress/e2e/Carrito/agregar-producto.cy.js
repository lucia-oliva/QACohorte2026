describe('carrito - sauce demo', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')

        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()

        cy.url().should('include', '/inventory.html')
    })

    it('agregar un producto al carrito', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').as('botonAgregar')
        cy.get('@botonAgregar').click()

        cy.get('[data-test="remove-sauce-labs-backpack"]').as('botonRemove')
        cy.get('@botonRemove')
            .should('be.visible')
            .and('have.text', 'Remove')

        cy.get('.shopping_cart_badge').as('badgeCarrito')
        cy.get('@badgeCarrito')
            .should('be.visible')
            .and('have.text', '1')
    })

})