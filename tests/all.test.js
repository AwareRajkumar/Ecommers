const request = require("supertest");
const app = require("../app");
const db = require('../models');

let token = null;
let product = null;
let category = null;


beforeAll(async () => {
    await db.sequelize.sync({force: true})
})
afterAll(async () => {
    await db.sequelize.close();
});


describe("Test Auth Operations", () => {
    test("it should init data", async () => {
        const response = await request(app)
            .post("/init");
        expect(response.body.statuscode).toBe(200);
    }, 10000);

    test("it should login via valid user", async () => {
        const response = await request(app)
            .post("/auth/login")
            .send({email: 'admin@noroff.no', password: 'P@ssword2023'});

        expect(response.body.statuscode).toBe(200);
        token = response.body.data.result
    });

    test("it should not login via invalid user", async () => {
        const response = await request(app)
            .post("/auth/login")
            .send({email: 'notfound@noroff.no', password: 'P@ssword2023'});
        expect(response.body.statuscode).toBe(404);
    });
});

describe("Test CRUD Operations", () => {
    test("it should create a category", async () => {
        const response = await request(app)
            .post("/categories")
            .set('Authorization', 'Bearer ' + token)
            .send({name: 'TEST_CATEGORY'})
        expect(response.body.statuscode).toBe(200);
    });
    test("it should get all categories", async () => {
        const response = await request(app)
            .get("/categories")
            .set('Authorization', 'Bearer ' + token)
        expect(response.body.data.result.length).toBe(7);
        category = response.body.data.result[response.body.data.result.length - 1]
    });
    test("it should get a specific category by id", async () => {
        const response = await request(app)
            .get(`/categories/${category.id}`)
            .set('Authorization', 'Bearer ' + token)
        expect(response.body.data.result.id).toBe(category.id);
    });
    test("it should update category by id", async () => {
        const response = await request(app)
            .put(`/categories/${category.id}`)
            .set('Authorization', 'Bearer ' + token)
            .send({name: 'TEST_CATEGORY_1'})
        expect(response.body.data.result).toBe("Category updated");
    });


    test("it should create a product", async () => {
        const response = await request(app)
            .post("/products")
            .set('Authorization', 'Bearer ' + token)
            .send({
                "name": "TEST_PRODUCT_1",
                "imageUrl": "http://images.restapi.co.za/products/product-iphone.png",
                "description": "test",
                "price": 200,
                "quantity": 100,
                "categoryId": category.id,
                "brandId": 1
            })
        expect(response.body.data.result).toBe('Product has been created');
    });
    test("it should get all products", async () => {
        const response = await request(app)
            .get("/products")
            .set('Authorization', 'Bearer ' + token)
        expect(response.body.statuscode).toBe(200);
        product = response.body.data.result[response.body.data.result.length - 1]
    });
    test("it should get a specific product by id", async () => {
        const response = await request(app)
            .get(`/products/${product.id}`)
            .set('Authorization', 'Bearer ' + token)
        expect(response.body.data.result.id).toBe(product.id);
    });

    test("it should update product by id", async () => {
        const response = await request(app)
            .put(`/products/${product.id}`)
            .set('Authorization', 'Bearer ' + token)
            .send({name: 'TEST_PRODUCT', quantity: 1000})
        expect(response.body.data.result).toBe("Product updated");
    });

    test("it should remove product by id", async () => {
        const response = await request(app)
            .delete(`/products/force/${product.id}`)
            .set('Authorization', 'Bearer ' + token)
        expect(response.body.data.result).toBe("Product has been removed");
    });

    test("it should remove category by id", async () => {
        const response = await request(app)
            .delete(`/categories/${category.id}`)
            .set('Authorization', 'Bearer ' + token)
        expect(response.body.data.result).toBe("Category has been removed");
    });
});

