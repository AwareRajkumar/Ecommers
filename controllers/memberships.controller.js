const Joi = require("joi");
const {StatusCodes} = require("http-status-codes");
const db = require("../models");


const list = async (req, res) => {
    const memberships = await db.Membership.findAll();
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: memberships,
        }
    })
}
const get = async (req, res) => {
    const membership = await db.Membership.findOne({
        where: {
            id: req.params.id
        }
    });

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: membership,
        }
    })
}
const create = async (req, res) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        minItems: Joi.number().min(0).required(),
        discountPercentage: Joi.number().min(0).required(),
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

    const membership = db.Membership.build(validatedBody);
    await membership.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Membership has been created",
        }
    })
}
const update = async (req, res) => {
    const schema = Joi.object({
        name: Joi.string().optional(),
        minItems: Joi.number().min(0).optional(),
        discountPercentage: Joi.number().min(0).optional(),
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
    const membership = await db.Membership.findOne({
        where: {
            id: req.params.id
        }
    });
    membership.update(validatedBody)
    await membership.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Membership updated",
        }
    })
}
const remove = async (req, res) => {

    const users = await db.User.findOne({
        where: {
            membershipId: req.params.id
        },
        raw: true
    })
    if (users) {
        return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send({
            status: 'error',
            statuscode: StatusCodes.UNPROCESSABLE_ENTITY,
            data: {
                result: "Membership is linked with users it cant be deleted",
            }
        })
    }
    const membership = await db.Membership.findOne({
        where: {
            id: req.params.id
        }
    });
    if (!membership) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'success',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "Membership not found",
            }
        })
    }
    await membership.destroy();
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Membership has been removed",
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
