const express = require('express');
const router = express.Router();
const authRouter = require('./auth');
const brandsRouter = require('./brands');
const cartRouter = require('./cart');
const categoryRouter = require('./categories');
const membersRouter = require('./membership');
const ordersRouter = require('./orders');
const productsRouter = require('./products');
const usersRouter = require('./users');
const adminRouter = require('./admin');
const {init} = require("../controllers/init.controller");
const {search} = require("../controllers/products.controller");


router.use(adminRouter);

router.post('/init', function (req, res, next) {
    // #swagger.tags = ['App Initializer']
    // #swagger.description = "Populate data into database"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    next()
}, init);
router.post('/search', (req, res, next) => {
    // #swagger.tags = ['Products']
    // #swagger.description = "Search for products by different params"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/search"
      }
    }
    */
    next();
}, search);
router.use(authRouter);
router.use(brandsRouter);
router.use(cartRouter);
router.use(categoryRouter);
router.use(membersRouter);
router.use(ordersRouter);
router.use(productsRouter);
router.use(usersRouter);
module.exports = router;
