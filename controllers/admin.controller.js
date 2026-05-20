const db = require("../models");
const {QueryTypes} = require("sequelize");
const {orderStatuses, roles: userRoles} = require("../consts");
const moment = require("moment/moment");


const index = async function (req, res) {
    // #swagger.ignore = true

    return res.render('index', {title: 'Admin Ecommerce'});
}

const products = async function (req, res) {
    // #swagger.ignore = true
    let query = 'select Products.id,Categories.name as category,Brands.name as brand, Products.name,Products.description,Products.imageUrl,Products.price,Products.quantity,Products.dateAdded,Products.deletedAt from Products join Brands on Brands.id = Products.brandId join Categories on Categories.id = Products.categoryId';
    const replacements = {};

    if (req.query.name) {
        query += ` where Products.name like :name`
        replacements.name = `%${req.query.name}%`;
    }
    if (req.query.category) {
        if (replacements.name) {
            query += ` and Categories.name like :category`
        } else {
            query += ` where Categories.name like :category`
        }
        replacements.category = `%${req.query.category}%`;
    }
    if (req.query.brand) {
        if (replacements.category) {
            query += ` and Brands.name like :brand`
        } else {
            query += ` where Brands.name like :brand`
        }
        replacements.brand = `%${req.query.brand}%`;
    }

    const products = await db.sequelize.query(query + ' order by Products.id asc', {
        replacements,
        type: QueryTypes.SELECT,
    });
    for (const product of products) {
        product.dateAdded = moment(product.dateAdded).format('YYYY-MM-DD hh:mm:ss');
    }

    const brands = await db.Brand.findAll({
        raw: true
    })

    const categories = await db.Category.findAll({
        raw: true
    })

    res.render('admin/products', {title: 'Products', products, brands, categories});
}

const brands = async function (req, res) {
    // #swagger.ignore = true

    const brands = await db.Brand.findAll({
        raw: true
    })
    res.render('admin/brands', {title: 'Brands', brands});
}

const categories = async function (req, res) {
    // #swagger.ignore = true
    const categories = await db.Category.findAll({
        raw: true
    })
    res.render('admin/categories', {title: 'Categories', categories});
}

const roles = function (req, res) {
    // #swagger.ignore = true
    const userRolesList = [
        {id: 1, name: userRoles.ADMIN},
        {id: 2, name: userRoles.USER}
    ]
    res.render('admin/roles', {title: 'Roles', roles: userRolesList});
}

const users = async function (req, res) {
    // #swagger.ignore = true
    const users = await db.User.findAll({
        raw: true,
        include: [
            {
                as: 'membership',
                model: db.Membership,
                attributes: ['id', 'name']
            }
        ]
    })
    const userRolesList = [
        {id: 1, name: userRoles.ADMIN},
        {id: 2, name: userRoles.USER}
    ]
    res.render('admin/users', {title: 'Users', users, roles: userRolesList});
}

const orders = async function (req, res) {
    // #swagger.ignore = true
    const statuses = [
        {id: 1, name: orderStatuses.ORDERED},
        {id: 2, name: orderStatuses.IN_PROGRESS},
        {id: 3, name: orderStatuses.COMPLETED}
    ]
    const orders = await db.Order.findAll({
        raw: true
    });
    for (let order of orders) {
        order.createdAt = moment(order.createdAt).format('YYYY-MM-DD hh:mm:ss');
        order.updatedAt = moment(order.updatedAt).format('YYYY-MM-DD hh:mm:ss');
    }
    res.render('admin/orders', {title: 'Orders', statuses, orders});
}

const logout = function (req, res) {
    // #swagger.ignore = true
    req.session.destroy();
    res.clearCookie('token');
    return res.redirect('/');
}

module.exports = {
    index,
    products,
    brands,
    categories,
    roles,
    users,
    orders,
    logout
}
