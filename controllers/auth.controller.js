const Joi = require("joi");
const {StatusCodes} = require("http-status-codes");
const db = require("../models");
const crypto = require("crypto");
const {roles} = require("../consts");
const {Op} = require("sequelize");
const {signToken} = require("../lib/authorization");

const hashPassword = (password) => {
    const salt = crypto.randomBytes(16).toString('hex');
    const hashedPassword = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
    return {salt, hashedPassword};
};
const verifyPassword = (password, hashedPassword, salt) => {
    return hashedPassword === crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
};


const register = async (req, res) => {

    const schema = Joi.object({
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        username: Joi.string().required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(8),
        address: Joi.string().required(),
        telephoneNumber: Joi.string().required()
    })
    let validatedBody = null;
    try {
        validatedBody = await schema.validateAsync(req.body);
    } catch (err) {
        console.log(err);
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
    validatedBody.email = validatedBody.email.toLowerCase();
    const existingUserEmail = await db.User.findOne({where: {email: validatedBody.email}})
    if (existingUserEmail) {
        return res.status(StatusCodes.CONFLICT).send(
            {
                status: 'error',
                statuscode: StatusCodes.CONFLICT,
                data: {
                    result: 'User already exists with this email',
                }
            }
        );
    }
    const existingUsername = await db.User.findOne({where: {username: validatedBody.username}})
    if (existingUsername) {
        return res.status(StatusCodes.CONFLICT).send(
            {
                status: 'error',
                statuscode: StatusCodes.CONFLICT,
                data: {
                    result: 'User already exists with this username',
                }
            }
        );
    }
    const {hashedPassword, salt} = hashPassword(validatedBody.password);
    validatedBody.password = hashedPassword;
    validatedBody.salt = salt;
    validatedBody.role = roles.USER;
    const user = db.User.build(validatedBody)
    const membership = await db.Membership.findOne({where: {name: 'Bronze'}})
    user.membershipId = membership.id;
    await user.save();
    return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send(
        {
            status: 'success',
            statuscode: StatusCodes.OK,
            data: {
                result: 'You created an account',
            }
        }
    );
}

const login = async (req, res) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(8),
        fromAdmin: Joi.boolean().optional(),
    })

    let validatedBody = null;
    try {
        validatedBody = await schema.validateAsync(req.body);
    } catch (err) {
        console.log(err);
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
            email: {
                [Op.like]: validatedBody.email
            }
        },
        raw: true,
    });
    if (!user) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'error',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: 'User not found',
            }
        })
    }
    if (!verifyPassword(validatedBody.password, user.password, user.salt)) {
        return res.status(StatusCodes.UNAUTHORIZED).send({
            status: 'error',
            statuscode: StatusCodes.UNAUTHORIZED,
            data: {
                result: 'Invalid password',
            }
        })
    }
    if (validatedBody.fromAdmin) {
        if (user.role !== roles.ADMIN) {
            return res.status(StatusCodes.FORBIDDEN).send({
                status: 'error',
                statuscode: StatusCodes.FORBIDDEN,
                data: {
                    result: 'Only admin user can login',
                }
            })
        }
    }
    delete user.password;
    delete user.salt;

    const token = signToken(user);
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: token,
        }
    })
}

module.exports = {
    register,
    login,
    hashPassword,
    verifyPassword,
}
