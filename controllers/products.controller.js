const Joi = require("joi");
const {StatusCodes} = require("http-status-codes");
const db = require("../models");
const {QueryTypes} = require("sequelize");

const search = async function (req, res) {
    let query = 'select Products.id,Categories.name as category,Brands.name as brand, Products.name,Products.description,Products.imageUrl,Products.price,Products.quantity,Products.dateAdded from Products join Brands on Brands.id = Products.brandId join Categories on Categories.id = Products.categoryId where deletedAt is null';
    const replacements = {};

    if (req.body.name) {
        query += ` and Products.name like :name`
        replacements.name = `%${req.body.name}%`;
    }
    if (req.body.category) {
        query += ` and Categories.name like :category`
        replacements.category = `%${req.body.category}%`;
    }
    if (req.body.brand) {
        query += ` and Brands.name like :brand`
        replacements.brand = `%${req.body.brand}%`;
    }
    const products = await db.sequelize.query(query, {
        replacements,
        type: QueryTypes.SELECT,
    });

    return res.status(StatusCodes.OK).send(
        {
            status: 'success',
            statuscode: StatusCodes.OK,
            data: {
                result: products,
            }
        }
    );
}

const list = async (req, res) => {
    const products = await db.Product.findAll({
        include: [
            {
                as: 'brand',
                model: db.Brand,
                attributes: ['id', 'name']
            }, {
                as: 'category',
                model: db.Category,
                attributes: ['id', 'name']
            }
        ]
    });
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: products,
        }
    })
}

const get = async (req, res) => {
    const product = await db.Product.findOne({
        where: {
            id: req.params.id
        },
        include: [
            {
                as: 'brand',
                model: db.Brand,
                attributes: ['id', 'name']
            }, {
                as: 'category',
                model: db.Category,
                attributes: ['id', 'name']
            }
        ]
    });

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: product,
        }
    })
}

const create = async (req, res) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        brandId: Joi.number().required(),
        categoryId: Joi.number().required(),
        description: Joi.string().required(),
        quantity: Joi.number().min(0).required(),
        price: Joi.number().min(1).required(),
        imageUrl: Joi.string().required()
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
            id: validatedBody.categoryId
        }
    });

    if (!category) {
        return res.status(StatusCodes.NOT_FOUND).send(
            {
                status: 'error',
                statuscode: StatusCodes.NOT_FOUND,
                data: {
                    result: 'Category not found',
                }
            }
        );
    }

    const brand = await db.Brand.findOne({
        where: {
            id: validatedBody.brandId
        }
    });

    if (!brand) {
        return res.status(StatusCodes.NOT_FOUND).send(
            {
                status: 'error',
                statuscode: StatusCodes.NOT_FOUND,
                data: {
                    result: 'Brand not found',
                }
            }
        );
    }

    const product = db.Product.build(validatedBody);
    await product.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Product has been created",
        }
    })
}

const update = async (req, res) => {
    const schema = Joi.object({
        name: Joi.string().optional(),
        brandId: Joi.number().optional(),
        categoryId: Joi.number().optional(),
        description: Joi.string().optional(),
        quantity: Joi.number().min(0).optional(),
        price: Joi.number().min(1).optional(),
        imageUrl: Joi.string().optional(),
        isDeleted: Joi.boolean().optional(),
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

    let product;
    const token = req.cookies.token;
    if (token) {
        // admin only
        product = await db.Product.findOne({
            where: {
                id: req.params.id
            },
            paranoid: false
        })
    } else {
        product = await db.Product.findOne({
            where: {
                id: req.params.id
            }
        })
    }

    if (!product) {
        return res.status(StatusCodes.NOT_FOUND).send(
            {
                status: 'error',
                statuscode: StatusCodes.NOT_FOUND,
                data: {
                    result: 'Product not found',
                }
            }
        );
    }

    if (validatedBody.categoryId) {
        const category = await db.Category.findOne({
            where: {
                id: validatedBody.categoryId
            }
        });

        if (!category) {
            return res.status(StatusCodes.NOT_FOUND).send(
                {
                    status: 'error',
                    statuscode: StatusCodes.NOT_FOUND,
                    data: {
                        result: 'Category not found',
                    }
                }
            );
        }
    }

    if (validatedBody.brandId) {
        const brand = await db.Brand.findOne({
            where: {
                id: validatedBody.brandId
            }
        });

        if (!brand) {
            return res.status(StatusCodes.NOT_FOUND).send(
                {
                    status: 'error',
                    statuscode: StatusCodes.NOT_FOUND,
                    data: {
                        result: 'Brand not found',
                    }
                }
            );
        }
    }


    product.update(validatedBody)
    await product.save();
    if (!validatedBody.isDeleted) {
        product.restore();
    }
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Product updated",
        }
    })
}

const remove = async (req, res) => {
    const product = await db.Product.findOne({
        where: {
            id: req.params.id
        }
    });
    if (!product) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'success',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "Product not found",
            }
        })
    }
    await product.destroy();
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Product has been removed",
        }
    })
}

const removeForce = async (req, res) => {
    const product = await db.Product.findOne({
        where: {
            id: req.params.id
        }
    });
    if (!product) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'success',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "Product not found",
            }
        })
    }
    await product.destroy({
        force: true
    });
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Product has been removed",
        }
    })
}

module.exports = {
    search,
    list,
    get,
    create,
    update,
    remove,
    removeForce
}
