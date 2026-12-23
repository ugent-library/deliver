const SPACE_ADMINS = Cypress.expose("SUPER_ADMIN_USER_NAME") +
  "," +
  Cypress.expose("SPACE_ADMIN_USER_NAME");

describe("Managing spaces", () => {
  beforeEach(() => {
    cy.loginAsSuperAdmin();
  });

  it("should rename a space", () => {
    const originalName = Cypress.expose("DEFAULT_SPACE");
    const renamedName = `R${Date.now()}`;

    cy.visit("/");
    cy.getByText("Edit space").click();
    cy.get("#space-name").should("have.value", originalName);
    cy.getByLabelText("Space name").clear().type(renamedName);
    cy.contains(".btn", "Save changes").click();
    cy.location("pathname").should("include", renamedName);
    cy.getByText(`${renamedName} folders`).should("be.visible");

    cy.getByText("Edit space").click();
    cy.getByLabelText("Space name").clear().type(originalName);
    cy.contains(".btn", "Save changes").click();
    cy.location("pathname").should("include", originalName);
  });

  it("should return an error if a new space name is empty", () => {
    cy.visit("/");

    cy.getByText("Make a new space").click();

    cy.location("pathname").should("eq", "/new-space");

    cy.get("#space-name").should("not.have.class", "is-invalid");
    cy.get("#space-name-invalid").should("not.exist");

    cy.getByLabelText("Space admins").type(SPACE_ADMINS);
    cy.contains(".btn", "Make Space").click();

    cy.get("#space-name").should("have.class", "is-invalid");
    cy.get("#space-name-invalid")
      .should("be.visible")
      .and("have.text", "name cannot be empty");
  });

  it("should return an error if a new space name contains invalid characters", () => {
    cy.visit("/");

    cy.getByText("Make a new space").click();

    cy.location("pathname").should("eq", "/new-space");

    cy.get("#space-name").should("not.have.class", "is-invalid");
    cy.get("#space-name-invalid").should("not.exist");

    cy.getByLabelText("Space name").clear().type("test space"); // Invalid trailing space
    cy.getByLabelText("Space admins").type(SPACE_ADMINS);
    cy.contains(".btn", "Make Space").click();

    cy.get("#space-name").should("have.class", "is-invalid");
    cy.get("#space-name-invalid")
      .should("be.visible")
      .and("have.text", "name must only contain letters a to z and digits");
  });

  it("should return an error if a new space name is already in use", () => {
    const SPACE_NAME = Cypress.expose("DEFAULT_SPACE");

    cy.visit("/");

    cy.getByText("Make a new space").click();

    cy.location("pathname").should("eq", "/new-space");

    cy.get("#space-name").should("not.have.class", "is-invalid");
    cy.get("#space-name-invalid").should("not.exist");

    cy.getByLabelText("Space name").clear().type(SPACE_NAME);
    cy.getByLabelText("Space admins").type(SPACE_ADMINS);
    cy.contains(".btn", "Make Space").click();

    cy.get("#space-name").should("have.class", "is-invalid");
    cy.get("#space-name-invalid")
      .should("be.visible")
      .and("have.text", "name must be unique");
  });
});
