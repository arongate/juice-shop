describe('/#/search category filter', () => {
  beforeEach(() => {
    cy.visit('/#/search')
  })

  it('should list categories with "All" selected by default', () => {
    cy.get('.category-chip').should('have.length.greaterThan', 1)
    cy.get('.category-chip').first().should('have.attr', 'aria-pressed', 'true')
  })

  it('should show only products of the selected category and reflect it in the URL', () => {
    cy.get('app-product').its('length').then((all) => {
      cy.get('.category-chip').contains('Apparel').click()
      cy.url().should('include', 'category=apparel')
      cy.get('.category-chip').contains('Apparel').should('have.attr', 'aria-pressed', 'true')
      cy.get('app-product').should('have.length.lessThan', all)
      cy.get('app-product').should('contain.text', 'T-Shirt')
    })
  })

  it('should restore all products when "All" is selected again', () => {
    cy.get('.category-chip').contains('Apparel').click()
    cy.get('.category-chip').first().click()
    cy.url().should('not.include', 'category=')
    cy.get('app-product').should('have.length.greaterThan', 4)
  })

  it('should preselect the category from the URL', () => {
    cy.visit('/#/search?category=apparel')
    cy.get('.category-chip').contains('Apparel').should('have.attr', 'aria-pressed', 'true')
  })
})
