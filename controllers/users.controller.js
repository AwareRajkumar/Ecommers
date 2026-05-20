const Joi = require("joi");
const {StatusCodes} = require("http-status-codes");
const db = require("../models");
const {hashPassword} = require("./auth.controller");
const {roles} = require("../consts");

const list = async (req, res) => {
    const users = await db.User.findAll({
        attributes: {exclude: ['password', 'salt']}
    });
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: users,
        }
    })
}

const get = async (req, res) => {
    const user = await db.User.findOne({
        where: {
            id: req.params.id
        },
        attributes: {exclude: ['password', 'salt']}
    });

    if (!user) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'error',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "User Not Found",
            }
        })
    }

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: user,
        }
    })
}

const create = async (req, res) => {
    const schema = Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        username: Joi.string().required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(8).required(),
        address: Joi.string().required(),
        telephoneNumber: Joi.string().required()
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

    validatedBody.role = roles.USER;

    const {hashedPassword, salt} = hashPassword(validatedBody.password)
    validatedBody.password = hashedPassword
    validatedBody.salt = salt
    const membership = await db.Membership.findOne({name: 'Bronze'})
    validatedBody.membershipId = membership.id;
    const user = db.User.build(validatedBody);
    await user.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "User has been created",
        }
    })
}

const update = async (req, res) => {
    const schema = Joi.object({
        firstName: Joi.string().optional(),
        lastName: Joi.string().optional(),
        username: Joi.string().optional(),
        email: Joi.string().email().optional(),
        password: Joi.string().min(8).optional(),
        address: Joi.string().optional(),
        telephoneNumber: Joi.string().optional(),
        role: Joi.string().valid(roles.USER, roles.ADMIN)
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
    const user = await db.User.findOne({
        where: {
            id: req.params.id
        }
    });
    if (!user) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'error',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "User Not Found",
            }
        })
    }

    if (validatedBody.password) {
        const {hashedPassword, salt} = hashPassword(validatedBody.password)
        validatedBody.password = hashedPassword
        validatedBody.salt = salt
    }
    user.update(validatedBody)
    await user.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "User updated",
        }
    })
}

const remove = async (req, res) => {
    const user = await db.User.findOne({
        where: {
            id: req.params.id
        }
    });
    if (!user) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'success',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "User not found",
            }
        })
    }
    await user.destroy();
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "User has been removed",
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
