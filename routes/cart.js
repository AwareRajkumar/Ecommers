const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cart.controller');
const {isAuth} = require("../middleware/auth");

router.get('/cart', isAuth, (req, res, next) => {
    // #swagger.tags = ['Cart']
    // #swagger.description = "Get user's cart details"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    next();
}, cartController.cartDetails);
router.post('/cart', isAuth, (req, res, next) => {
    // #swagger.tags = ['Cart']
    // #swagger.description = "Add item to cart"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/addItemToCart"
      }
    }
    */
    next();
}, cartController.addToCart);
router.put('/cart', isAuth, (req, res, next) => {
    // #swagger.tags = ['Cart']
    // #swagger.description = "Update cart"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/updateCart"
      }
    }
    */
    next();
}, cartController.updateCart);
router.delete('/cart', isAuth, (req, res, next) => {
    // #swagger.tags = ['Cart']
    // #swagger.description = "Remove an item from cart"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/removeItemFromCart"
      }
    }
    */
    next();
}, cartController.remove);
router.post('/cart/checkout/now', isAuth, (req, res, next) => {
    // #swagger.tags = ['Cart']
    // #swagger.description = "Create an order by checking out the cart"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    next();
}, cartController.checkout);

module.exports = router;
