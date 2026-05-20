const express = require('express');
const productsController = require("../controllers/products.controller");
const {isAdmin} = require("../middleware/auth");
const router = express.Router();

router.get('/products', (req, res, next) => {
    // #swagger.tags = ['Products']
    // #swagger.description = "List all products"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    next();
}, productsController.list);

router.get('/products/:id', (req, res, next) => {
    // #swagger.tags = ['Products']
    // #swagger.description = "Get a product by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
     */
    next();
}, productsController.get);

router.post('/products', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Products']
    // #swagger.description = "Add a new product"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/product"
      }
    }
    */
    next();
}, productsController.create);

router.put('/products/:id', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Products']
    // #swagger.description = "Update a product"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /*
    #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
    #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/product"
      }
    }
    */
    next();
}, productsController.update);

router.delete('/products/:id', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Products']
    // #swagger.description = "Delete a product by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
     */
    next();
}, productsController.remove);

router.delete('/products/force/:id', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Products']
    // #swagger.description = "Delete a product forcefully by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
     */
    next();
}, productsController.removeForce);

module.exports = router;
