describe("intercepting Network Requests", () => {
    it("mock ablums", () => {
        cy.intercept("GET", "/api/albums", {
            statusCode: 200,
            body: [
                {
                    id: 1,
                    name: "Ripcord",
                    release_date: 1755448583576,
                    author_name: "Tainy",
                    author_id: 1
                }
            ]
        }).as("getAlbums");
        cy.visit("/");
        cy.wait("@getAlbums");
        cy.contains("Ripcord").should("be.visible");
    });

    it("mock error response", () => {
        cy.intercept("GET", "/api/albums", {
            statusCode: 500
        }).as("getAlbumsError");
        cy.visit("/");
        cy.wait("@getAlbumsError");
        cy.contains("Failed to load albums").should("be.visible");
    });

    it("mock search", () => {
        cy.intercept("GET", "/api/search/ma", {
            body: {
                songs: [
                    {
                        id: 1,
                        name: "I'm Sorry",
                        album_name: "Ripcord",
                        author_name: "Tainy"
                    }
                ],
                albums: [
                    {
                        id: 2,
                        name: "Rise Of An Empire",
                        release_date: 1747999299470,
                        author_name: "Tainy",
                        author_id: 1
                    }
                ],
                authors: [
                    {
                        id: 4,
                        name: "Marco Antonio Solís",
                        bio: null
                    }
                ]
            }
        }).as("getSearchApi");
        cy.visit("/search?q=ma");
        cy.wait("@getSearchApi");
        cy.contains("I'm Sorry").should("be.visible");
    });
    it("mock loading state", () => {
        cy.intercept("GET", "/api/albums", {
            statusCode: 200,
            body: [
                {
                    id: 1,
                    name: "Ripcord",
                    release_date: 1755448583576,
                    author_name: "Tainy",
                    author_id: 1
                }
            ]
        }).as("getAlbumsDelay");
        cy.visit("/");
        cy.contains("Loading...").should("be.visible");
        cy.wait("@getAlbumsDelay");
        cy.contains("Loading").should("not.exist");
    });
});
