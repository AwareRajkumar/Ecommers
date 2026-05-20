const Joi = require("joi");
const {StatusCodes} = require("http-status-codes");
const db = require("../models");
const {orderStatuses, roles} = require("../consts");


const list = async (req, res) => {
    let orders = [];
    if (req.user.role === roles.ADMIN) {
        orders = await db.Order.findAll();
    } else {
        orders = await db.Order.findAll({
            where: {
                userId: req.user.id
            }
        });
    }
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: orders,
        }
    })
}

const get = async (req, res) => {

    let order = null;
    if (req.user.role === roles.ADMIN) {
        order = await db.Order.findOne({
            where: {
                id: req.params.id
            }
        });
    } else {
        order = await db.Order.findOne({
            where: {
                id: req.params.id,
                userId: req.user.id
            }
        });
    }
    if (!order) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'error',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: 'Order not found',
            }
        })
    }
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: order,
        }
    })
}

const update = async (req, res) => {
    const schema = Joi.object({
        status: Joi.string().allow(orderStatuses.IN_PROGRESS, orderStatuses.ORDERED, orderStatuses.COMPLETED),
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
    const order = await db.Order.findOne({
        where: {
            id: req.params.id
        }
    });
    order.status = validatedBody.status;
    await order.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Order updated",
        }
    })
}

module.exports = {
    list,
    get,
    update,
}
