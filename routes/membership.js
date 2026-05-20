const express = require('express');
const membershipsController = require("../controllers/memberships.controller");
const {isAdmin} = require("../middleware/auth");
const router = express.Router();

router.get('/memberships', (req, res, next) => {
    // #swagger.tags = ['Memberships']
    // #swagger.description = "List all memberships"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    next();
}, membershipsController.list);

router.get('/memberships/:id', (req, res, next) => {
    // #swagger.tags = ['Memberships']
    // #swagger.description = "Get a Membership by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
     */
    next();
}, membershipsController.get);

router.post('/memberships', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Memberships']
    // #swagger.description = "Add a new membership"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['body'] = {
    "name": "body",
    "in": "body",
    "schema": {
      $ref: "#/definitions/membership"
      }
    }
    */
    next();
}, membershipsController.create);

router.put('/memberships/:id', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Memberships']
    // #swagger.description = "Update a membership"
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
      $ref: "#/definitions/membership"
      }
    }
    */
    next();
}, membershipsController.update);

router.delete('/memberships/:id', isAdmin, (req, res, next) => {
    // #swagger.tags = ['Memberships']
    // #swagger.description = "Delete a membership by id"
    // #swagger.produces = ['application/json']
    // #swagger.responses = [200]
    /* #swagger.parameters['id'] = {
        "name": "id",
        "in": "path",
        "required": true,
        }
     */
    next();
}, membershipsController.remove);

module.exports = router;
