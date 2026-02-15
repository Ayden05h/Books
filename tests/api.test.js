const request = require("supertest");
const app = require("../server");

describe("Books API", () => {

    test("GET /api/books should return all books", async () => {
        const res = await request(app).get("/api/books");
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    test("GET /api/books/1 should return a single book", async () => {
        const res = await request(app).get("/api/books/1");
        expect(res.statusCode).toBe(200);
        expect(res.body.id).toBe(1);
    });

    test("GET /api/books/999 should return 404", async () => {
        const res = await request(app).get("/api/books/999");
        expect(res.statusCode).toBe(404);
    });

    test("POST /api/books should create a new book", async () => {
        const res = await request(app)
            .post("/api/books")
            .send({
                title: "Test Book",
                author: "Tester",
                genre: "Test",
                copiesAvailable: 1
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.title).toBe("Test Book");
    });

    test("PUT /api/books/1 should update a book", async () => {
        const res = await request(app)
            .put("/api/books/1")
            .send({ title: "Updated Title" });

        expect(res.statusCode).toBe(200);
        expect(res.body.title).toBe("Updated Title");
    });

    test("DELETE /api/books/1 should delete a book", async () => {
        const res = await request(app).delete("/api/books/1");
        expect(res.statusCode).toBe(200);
    });

    test("DELETE non-existing book should return 404", async () => {
        const res = await request(app).delete("/api/books/999");
        expect(res.statusCode).toBe(404);
    });

});
