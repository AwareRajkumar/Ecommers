const express = require('express');
const categoriesController = require("../controllers/categories.controller");
const {isAdmin} = require("../middleware/auth");
const router = express.Router();

router.get('/categories', (req, res, next) => {
    // #swagger.tags = ['Categories']
    // #swagger.description = "List all categories"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    next();
}, categoriesController.list);

router.get('/categories/:id', (req, res, next) => {
    // #swagger.tags = ['Categories']
    // #swagger.description = "Get a category by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
     */
    next();
}, categoriesController.get);

router.post('/categories', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Categories']
    // #swagger.description = "Add a new category"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/category"
      }
    }
    */
    next();
}, categoriesController.create);

router.put('/categories/:id', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Categories']
    // #swagger.description = "Update A category"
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
      $ref: "#/definitions/category"
      }
    }
    */
    next();
}, categoriesController.update);

router.delete('/categories/:id', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Categories']
    // #swagger.description = "Delete a category by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
     */
    next();
}, categoriesController.remove);

module.exports = router;
