describe('Pruebas API - Petstore Mascotas', () => {
  let petId;

  it('Añadir una mascota a la tienda', () => {
    cy.request('POST', 'https://petstore.swagger.io/v2/pet', {
      id: Date.now(),
      name: 'Firulais',
      status: 'available'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.name).to.eq('Firulais');
      petId = response.body.id;
    });
  });

  it('Consultar la mascota ingresada previamente por ID)', () => {
    cy.request('GET', `https://petstore.swagger.io/v2/pet/${petId}`)
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.id).to.eq(petId);
      });
  });

  it('Actualizar el nombre y estatus de la mascota a "sold"', () => {
    cy.request('PUT', 'https://petstore.swagger.io/v2/pet', {
      id: petId,
      name: 'Max',
      status: 'sold'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.name).to.eq('Max');
      expect(response.body.status).to.eq('sold');
    });
  });

  it('Consultar la mascota modificada por estatus', () => {
    cy.request('GET', 'https://petstore.swagger.io/v2/pet/findByStatus?status=sold')
      .then((response) => {
        expect(response.status).to.eq(200);
        const pets = response.body.map(p => p.id);
        expect(pets).to.include(petId);
      });
  });
});
