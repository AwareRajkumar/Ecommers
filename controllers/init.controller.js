const crypto = require("crypto");
const {roles} = require("../consts");
const axios = require("axios");
const {StatusCodes} = require("http-status-codes");
const db = require("../models");
const {hashPassword} = require("./auth.controller");
const salt = crypto.randomBytes(16);

const mapCategory = async (name) => {
    const existingCategory = await db.Category.findOne({where: {name}});
    if (!existingCategory) {
        return await db.Category.create({name})
    }
    return existingCategory;
}
const mapBrand = async (name) => {
    const existingBrand = await db.Brand.findOne({where: {name}});
    if (!existingBrand) {
        return await db.Brand.create({name})
    }
    return existingBrand;
}

const mapProduct = async (item) => {
    const brand = await mapBrand(item.brand);
    const category = await mapCategory(item.category);
    return await db.Product.create({
        name: item.name,
        description: item.description,
        imageUrl: item.imgurl,
        price: item.price,
        quantity: item.quantity,
        dateAdded: new Date(item.date_added),
        brandId: brand.id,
        categoryId: category.id,
    })
}

exports.init = async function (req, res) {
    const initApp = await db.InitApp.findOne({
        where: {
            init: true
        }
    })
    if (initApp) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(
            {
                status: 'success',
                statuscode: StatusCodes.INTERNAL_SERVER_ERROR,
                data: {
                    result: 'Init already has been successfully completed',
                }
            }
        );
    }
    try {
        const response = await axios.get('http://backend.restapi.co.za/items/products');
        for (let item of response.data.data) {
            await mapProduct(item);
        }
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(
            {
                status: 'success',
                statuscode: StatusCodes.INTERNAL_SERVER_ERROR,
                data: {
                    result: err.toString(),
                }
            }
        );
    }


    const membership = await db.Membership.create({name: 'Bronze', minItems: 0, discountPercentage: 0})
    await db.Membership.create({name: 'Silver', minItems: 15, discountPercentage: 15})
    await db.Membership.create({name: 'Gold', minItems: 30, discountPercentage: 30})
    const {hashedPassword, salt} = hashPassword('P@ssword2023')
    await db.User.create({
        firstName: "Admin",
        lastName: "Support",
        username: "admin",
        email: "admin@noroff.no",
        password: hashedPassword,
        salt,
        address: "online",
        telephoneNumber: "911",
        role: roles.ADMIN,
        membershipId: membership.id
    },)
    await db.User.create({
        firstName: "User",
        lastName: "Support",
        username: "user",
        email: "user@noroff.no",
        password: hashedPassword,
        salt,
        address: "online",
        telephoneNumber: "911",
        role: roles.USER,
        membershipId: membership.id
    })
    await db.InitApp.create({init: true});
    return res.status(StatusCodes.OK).send(
        {
            status: 'success',
            statuscode: StatusCodes.OK,
            data: {
                result: 'Data has been initialized successfully.',
            }
        }
    );
}

