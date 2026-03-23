describe("Pizza order flow", () => {
  beforeEach(() => {
    cy.visit("/pizza");
  });

  it("allows typing into the name input", () => {
    cy.get('[data-cy="name-input"]').type("Nurbeyza").should("have.value", "Nurbeyza");
  });

  it("allows selecting multiple ingredients", () => {
    cy.get('[data-cy="ingredient-pepperoni"]').check();
    cy.get('[data-cy="ingredient-sosis"]').check();
    cy.get('[data-cy="ingredient-domates"]').check();
    cy.get('[data-cy="ingredient-misir"]').check();

    cy.get(".ingredient-item input:checked").should("have.length", 4);
  });

  it("keeps submit disabled until form is valid", () => {
    cy.get('[data-cy="submit-order"]').should("be.disabled");

    cy.get('[data-cy="name-input"]').type("Nurbeyza");
    cy.get('[data-cy="size-m"]').check();
    cy.get('[data-cy="dough-select"]').select("Ince");
    cy.get('[data-cy="ingredient-pepperoni"]').check();
    cy.get('[data-cy="ingredient-sosis"]').check();
    cy.get('[data-cy="ingredient-domates"]').check();

    cy.get('[data-cy="submit-order"]').should("be.disabled");

    cy.get('[data-cy="ingredient-misir"]').check();
    cy.get('[data-cy="submit-order"]').should("not.be.disabled");
  });

  it("submits the form and navigates to success page", () => {
    cy.intercept("POST", "https://reqres.in/api/pizza", {
      statusCode: 201,
      body: {
        id: "101",
        createdAt: "2026-02-14T10:00:00.000Z",
      },
    }).as("createOrder");

    cy.get('[data-cy="name-input"]').type("Nurbeyza");
    cy.get('[data-cy="size-m"]').check();
    cy.get('[data-cy="dough-select"]').select("Ince");
    cy.get('[data-cy="ingredient-pepperoni"]').check();
    cy.get('[data-cy="ingredient-sosis"]').check();
    cy.get('[data-cy="ingredient-domates"]').check();
    cy.get('[data-cy="ingredient-misir"]').check();

    cy.get('[data-cy="submit-order"]').click();

    cy.wait("@createOrder").then(({ request, response }) => {
      expect(response?.statusCode).to.eq(201);
      expect(request.body.name).to.eq("Nurbeyza");
      expect(request.body.size).to.eq("M");
      expect(request.body.ingredients).to.have.length(4);
    });

    cy.url().should("include", "/success");
    cy.contains("SİPARİŞİNİZ ALINDI!").should("be.visible");
    cy.contains("Sipariş No: 101").should("be.visible");
  });
});
