describe('Flujo de compra en Saucedemo', () => {
  const baseUrl = 'https://www.saucedemo.com/';

  it('Debería completar el flujo de compra exitosamente', () => {
    
    cy.visit(baseUrl);

    // 1. Login
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // 2. Agregar productos al carrito
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // 3. Ir al carrito
    cy.get('.shopping_cart_link').click();
    cy.get('.cart_item').should('have.length', 2);

    // 4. Checkout
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type('Bryan');
    cy.get('[data-test="lastName"]').type('Llamuca');
    cy.get('[data-test="postalCode"]').type('180150');
    cy.get('[data-test="continue"]').click();

    // 5. Finalizar compra
    cy.get('[data-test="finish"]').click();

    // 6. Mensaje final
    cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!');
  });
});
