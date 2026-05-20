const jwt = require('jsonwebtoken');
const signToken = (user) => {
    return jwt.sign(user, process.env.JWT_SECRET, {
        expiresIn: '2 hours',
    })
}

const verifyToken = (token) => {
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        return {
            status: true,
            payload: decoded,
        }
    } catch (err) {
        return {
            status: false,
            message: err.toString(),
        }
    }
}

module.exports = {
    signToken,
    verifyToken,
}
