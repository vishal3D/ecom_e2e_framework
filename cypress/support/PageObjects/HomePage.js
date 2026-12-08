import ProductPage from './ProductPage'

class HomePage {
    goTo(url) {
        cy.visit(url)
    }
    loginWithDemoAccount() {
        cy.contains('form p', 'username is').find('b').should('have.length', 2).then(($hints) => {
            cy.get('#username').type($hints.eq(0).text(), { log: false })
            cy.get('#password').type($hints.eq(1).text(), { log: false, parseSpecialCharSequences: false })
        })
        cy.contains("Sign In").click()
        return new ProductPage()
    }
}
export default HomePage;