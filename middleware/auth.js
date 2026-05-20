const {roles} = require("../consts");
const {verifyToken} = require("../lib/authorization");
const {StatusCodes} = require("http-status-codes");
const db = require("../models");

// Middleware function to determine if the API endpoint request is from an authenticated user
const isAuth = async (req, res, next) => {
    let token = req.headers.authorization?.split(' ')[1];
    if (!token){
        token = req.cookies.token;
    }
    if (!token) {
        return res.status(StatusCodes.UNAUTHORIZED).send({
            status: 'error',
            statuscode: StatusCodes.UNAUTHORIZED,
            data: {
                result: "JWT token not provided",
            }
        })
    }
    let decodedToken;
    try {
        decodedToken = verifyToken(token);
        if (!decodedToken.status) {
            return res.status(StatusCodes.UNAUTHORIZED).send({
                status: 'error',
                statuscode: StatusCodes.UNAUTHORIZED,
                data: {
                    result: decodedToken.message,
                }
            })
        }
        const user = await db.User.findByPk(decodedToken.payload.id);
        if (!user) {
            return res.status(StatusCodes.UNAUTHORIZED).send({
                status: 'error',
                statuscode: StatusCodes.UNAUTHORIZED,
                data: {
                    result: 'Invalid JWT token',
                }
            })
        }
        req.user = user;
        next();
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).send({
            status: 'error',
            statuscode: StatusCodes.INTERNAL_SERVER_ERROR,
            data: {
                result: err.toString(),
            }
        })
    }
}

const isAdmin = async (req, res, next) => {
    let token = req.headers.authorization?.split(' ')[1];
    if (!token){
        token = req.cookies.token;
    }
    if (!token) {
        return res.status(StatusCodes.UNAUTHORIZED).send({
            status: 'error',
            statuscode: StatusCodes.UNAUTHORIZED,
            data: {
                result: "JWT token not provided",
            }
        })
    }
    let decodedToken;
    try {
        decodedToken = verifyToken(token);
        if (!decodedToken.status) {
            return res.status(StatusCodes.UNAUTHORIZED).send({
                status: 'error',
                statuscode: StatusCodes.UNAUTHORIZED,
                data: {
                    result: decodedToken.message,
                }
            })
        }
        const user = await db.User.findByPk(decodedToken.payload.id);
        if (!user) {
            return res.status(StatusCodes.UNAUTHORIZED).send({
                status: 'error',
                statuscode: StatusCodes.UNAUTHORIZED,
                data: {
                    result: 'Invalid JWT token',
                }
            })
        }
        if (user.role !== roles.ADMIN) {
            return res.status(StatusCodes.FORBIDDEN).send({
                status: 'error',
                statuscode: StatusCodes.FORBIDDEN,
                data: {
                    result: 'Only admin can access this resource',
                }
            })
        }
        req.user = user;
        next();
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).send({
            status: 'error',
            statuscode: StatusCodes.INTERNAL_SERVER_ERROR,
            data: {
                result: err.toString(),
            }
        })
    }
}

const isAuthSession = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        if (req.url === '/') {
            res.clearCookie('token');
            return next();
        }
        return res.redirect(`/`);
    }
    let decodedToken;
    try {
        decodedToken = verifyToken(token);
        if (!decodedToken.status) {
            res.clearCookie('token');
            return res.redirect(`/`);
        }
        const user = await db.User.findByPk(decodedToken.payload.id);
        if (!user) {
            res.clearCookie('token');
            return res.redirect(`/`);
        }
        if (user.role !== roles.ADMIN) {
            res.clearCookie('token');
            return res.redirect(`/`);
        }
        req.user = user;
        if (req.url === '/') {
            return res.redirect(`/admin/products`);
        }
        next();
    } catch (err) {
        res.clearCookie('token');
        return res.redirect(`/`);
    }
}


module.exports = {
    isAuth,
    isAdmin,
    isAuthSession
};

