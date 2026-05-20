const express = require('express');
const {isAuthSession} = require("../middleware/auth");
const db = require("../models");
const moment = require("moment");
const {roles, orderStatuses} = require("../consts");
const router = express.Router();
const adminController = require("../controllers/admin.controller");

router.get('/', isAuthSession, adminController.index);
router.get('/admin/products', isAuthSession, adminController.products);
router.get('/admin/brands', isAuthSession, adminController.brands);
router.get('/admin/categories', isAuthSession, adminController.categories);
router.get('/admin/roles', isAuthSession, adminController.roles);
router.get('/admin/users', isAuthSession, adminController.users);
router.get('/admin/orders', isAuthSession, adminController.orders);
router.get('/admin/logout', isAuthSession, adminController.logout);

module.exports = router;
