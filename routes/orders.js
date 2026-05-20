const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orders.controller');
const {isAdmin, isAuth} = require("../middleware/auth");

router.get('/orders', isAuth, (req, res, next) => {
    // #swagger.tags = ['Orders']
    // #swagger.description = "List all orders"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    next();
}, orderController.list);

router.get('/orders/:id', isAuth, (req, res, next) => {
    // #swagger.tags = ['Orders']
    // #swagger.description = "Get a order by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true
        }
     */
    next();
}, orderController.get);

router.put('/orders/:id', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Orders']
    // #swagger.description = "Update a order"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /*
    #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true
        }
    #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/order"
      }
    }
    */
    next();
}, orderController.update);

module.exports = router;
