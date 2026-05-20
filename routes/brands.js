const express = require('express');
const router = express.Router();

const brandsController = require('../controllers/brands.controller');
const {isAdmin} = require("../middleware/auth");

router.get('/brands', (req, res, next) => {
    // #swagger.tags = ['Brands']
    // #swagger.description = "List all brands"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    next();
}, brandsController.list);

router.get('/brands/:id', (req, res, next) => {
    // #swagger.tags = ['Brands']
    // #swagger.description = "Get a brand by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
     */
    next();
}, brandsController.get);

router.post('/brands', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Brands']
    // #swagger.description = "Add a new brand"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/brand"
      }
    }
    */
    next();
}, brandsController.create);

router.put('/brands/:id', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Brands']
    // #swagger.description = "Update a brand"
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
      $ref: "#/definitions/brand"
      }
    }
    */
    next();
}, brandsController.update);

router.delete('/brands/:id', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Brands']
    // #swagger.description = "Delete a brand by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
     */
    next();
}, brandsController.remove);

module.exports = router;
