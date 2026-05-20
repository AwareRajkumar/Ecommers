const express = require('express');
const {login, register} = require("../controllers/auth.controller");
const router = express.Router();


router.post('/auth/register', (req, res, next) => {
    // #swagger.tags = ['Auth']
    // #swagger.description = "Register a user"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/register"
      }
    }
    */
    next();
}, register);
router.post('/auth/login', (req, res, next) => {
    // #swagger.tags = ['Auth']
    // #swagger.description = "Login a user"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/login"
      }
    }
    */
    next();
}, login);

module.exports = router;
