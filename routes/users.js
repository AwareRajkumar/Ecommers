const express = require('express');
const usersController = require("../controllers/users.controller");
const router = express.Router();


router.get('/users', (req, res, next) => {
    // #swagger.tags = ['Users']
    // #swagger.description = "List all users"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    next();
}, usersController.list);

router.get('/users/:id', (req, res, next) => {
    // #swagger.tags = ['Users']
    // #swagger.description = "Get a user by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
     */
    next();
}, usersController.get);

router.post('/users', (req, res, next) => {
    // #swagger.tags = ['Users']
    // #swagger.description = "Add a new user"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/user"
      }
    }
    */
    next();
}, usersController.create);

router.put('/users/:id', (req, res, next) => {
    // #swagger.tags = ['Users']
    // #swagger.description = "Update a user"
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
      $ref: "#/definitions/user"
      }
    }
    */
    next();
}, usersController.update);

router.delete('/users/:id', (req, res, next) => {
    // #swagger.tags = ['Users']
    // #swagger.description = "Delete a user by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
     */
    next();
}, usersController.remove);


module.exports = router;
