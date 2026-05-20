const Joi = require("joi");
const {StatusCodes} = require("http-status-codes");
const db = require("../models");


const list = async (req, res) => {
    const brands = await db.Brand.findAll();
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: brands,
        }
    })
}
const get = async (req, res) => {
    const brand = await db.Brand.findOne({
        where: {
            id: req.params.id
        }
    });

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: brand,
        }
    })
}
const create = async (req, res) => {
    const schema = Joi.object({
        name: Joi.string().required(),
    })
    let validatedBody = null;
    try {
        validatedBody = await schema.validateAsync(req.body);
    } catch (err) {
        return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send(
            {
                status: 'error',
                statuscode: StatusCodes.UNPROCESSABLE_ENTITY,
                data: {
                    result: err.details,
                }
            }
        );
    }

    const brand = db.Brand.build(validatedBody);
    await brand.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Brand has been created",
        }
    })
}
const update = async (req, res) => {
    const schema = Joi.object({
        name: Joi.string().required(),
    })
    let validatedBody = null;
    try {
        validatedBody = await schema.validateAsync(req.body);
    } catch (err) {
        return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send(
            {
                status: 'error',
                statuscode: StatusCodes.UNPROCESSABLE_ENTITY,
                data: {
                    result: err.details,
                }
            }
        );
    }
    const brand = await db.Brand.findOne({
        where: {
            id: req.params.id
        }
    });
    brand.name = validatedBody.name;
    await brand.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Brand updated",
        }
    })
}
const remove = async (req, res) => {

    const products = await db.Product.findOne({
        where: {
            brandId: req.params.id
        },
        raw: true
    })
    if (products) {
        return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send({
            status: 'error',
            statuscode: StatusCodes.UNPROCESSABLE_ENTITY,
            data: {
                result: "Brand is linked with products it cant be deleted",
            }
        })
    }
    const brand = await db.Brand.findOne({
        where: {
            id: req.params.id
        }
    });
    if (!brand){
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'success',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "Brand not found",
            }
        })
    }
    await brand.destroy();
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Brand has been removed",
        }
    })
}

module.exports = {
    list,
    get,
    create,
    update,
    remove
}
