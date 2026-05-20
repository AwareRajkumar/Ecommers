const Joi = require("joi");
const {StatusCodes} = require("http-status-codes");
const db = require("../models");

const list = async (req, res) => {
    const categories = await db.Category.findAll();
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: categories,
        }
    })
}
const get = async (req, res) => {
    const category = await db.Category.findOne({
        where: {
            id: req.params.id
        }
    });

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: category,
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

    const category = db.Category.build(validatedBody);
    await category.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Category has been created",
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
    const category = await db.Category.findOne({
        where: {
            id: req.params.id
        }
    });
    if (!category) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'success',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "Category not found",
            }
        })
    }
    category.name = validatedBody.name;
    await category.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Category updated",
        }
    })
}
const remove = async (req, res) => {

    const products = await db.Product.findOne({
        where: {
            categoryId: req.params.id
        },
        raw: true
    })
    if (products) {
        return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send({
            status: 'error',
            statuscode: StatusCodes.UNPROCESSABLE_ENTITY,
            data: {
                result: "Category is linked with products it cant be deleted",
            }
        })
    }
    const category = await db.Category.findOne({
        where: {
            id: req.params.id
        }
    });
    if (!category) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'success',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "Category not found",
            }
        })
    }
    await category.destroy();
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Category has been removed",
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
