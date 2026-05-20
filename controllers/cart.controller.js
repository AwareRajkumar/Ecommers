const Joi = require("joi");
const {StatusCodes} = require("http-status-codes");
const db = require("../models");
const {QueryTypes, Op} = require("sequelize");

const generateOrderId = () => {
    let characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    let result = '';
    for (let i = 0; i < 8; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

const cartDetails = async (req, res) => {
    let cart = await db.Cart.findOne({
        attributes: ['id', 'total', 'subtotal', 'discount', 'updatedAt'],
        where: {
            userId: req.user.id
        }
    })
    if (!cart) {
        cart = db.Cart.build({
            userId: req.user.id,
        })
        await cart.save();
        cart = await db.Cart.findOne({
            attributes: ['id', 'total', 'subtotal', 'discount', 'updatedAt'],
            where: {
                userId: req.user.id
            }
        })
    }
    cart = JSON.parse(JSON.stringify(cart));
    cart.items = await db.CartItem.findAll({
        attributes: ['id', 'cartId', 'quantity', 'unitPrice', 'productId', 'updatedAt'],
        include: [
            {
                as: 'product',
                model: db.Product,
                attributes: ['id', 'name', 'imageUrl', 'description', 'price', 'dateAdded', 'updatedAt']
            }
        ]
    });
    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: cart,
        }
    })
}

const addToCart = async (req, res) => {
    const schema = Joi.object({
        productId: Joi.number().required(),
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
    const product = await db.Product.findOne({
        where: {
            id: validatedBody.productId
        },
        raw: true
    });
    if (!product) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'error',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "Product not found",
            }
        })
    }
    if (product.quantity === 0) {
        return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send({
            status: 'error',
            statuscode: StatusCodes.UNPROCESSABLE_ENTITY,
            data: {
                result: "Product has not enough quantity",
            }
        })
    }
    let cart = await db.Cart.findOne({where: {userId: req.user.id}});
    if (!cart) {
        cart = db.Cart.build({
            userId: req.user.id,
        })
        await cart.save();
    }
    const cartItem = await db.CartItem.findOne({
        where: {
            cartId: cart.id,
            productId: product.id,
        }
    })
    if (cartItem) {
        if (product.quantity < cartItem.quantity + 1) {
            return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send({
                status: 'error',
                statuscode: StatusCodes.UNPROCESSABLE_ENTITY,
                data: {
                    result: "Product has not enough quantity",
                }
            })
        }
        cartItem.quantity++;
        await cartItem.save();
    } else {
        const newCartItem = db.CartItem.build({
            quantity: 1,
            unitPrice: product.price,
            cartId: cart.id,
            productId: product.id,
        })
        await newCartItem.save();
    }
    const aggregateCartItems = await db.sequelize.query('select sum(CartItems.quantity * CartItems.unitPrice) as subtotal from CartItems where cartId = :cartId and deletedAt is null', {
        replacements: {cartId: cart.id},
        type: QueryTypes.SELECT
    });
    cart.subtotal = aggregateCartItems[0].subtotal;
    cart.total = aggregateCartItems[0].subtotal;
    await cart.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Product has been added to cart",
        }
    })
}

const updateCart = async (req, res) => {
    const schema = Joi.object({
        productId: Joi.number().required(),
        quantity: Joi.number().required(),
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
    const product = await db.Product.findOne({where: {id: validatedBody.productId}, raw: true});
    if (!product) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'error',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "Product not found",
            }
        })
    }
    let cart = await db.Cart.findOne({where: {userId: req.user.id}});

    if (!cart) {
        cart = db.Cart.build({
            userId: req.user.id,
        })
        await cart.save();
    }

    const cartItem = await db.CartItem.findOne({
        where: {
            cartId: cart.id,
            productId: product.id,
        }
    })
    if (product.quantity < validatedBody.quantity) {
        return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send({
            status: 'error',
            statuscode: StatusCodes.UNPROCESSABLE_ENTITY,
            data: {
                result: "Product has not enough quantity",
            }
        })
    }


    if (cartItem) {
        if (validatedBody.quantity <= 0) {
            await cartItem.destroy();
        } else {
            cartItem.quantity = validatedBody.quantity;
            await cartItem.save();
        }
    } else {
        if (validatedBody.quantity > 0) {
            const newCartItem = db.CartItem.build({
                quantity: validatedBody.quantity,
                unitPrice: product.price,
                cartId: cart.id,
                productId: product.id,
            })
            await newCartItem.save();
        }
    }


    const aggregateCartItems = await db.sequelize.query('select sum(CartItems.quantity * CartItems.unitPrice) as subtotal from CartItems where cartId = :cartId and deletedAt is null', {
        replacements: {cartId: cart.id},
        type: QueryTypes.SELECT
    });
    cart.subtotal = aggregateCartItems[0].subtotal;
    cart.total = aggregateCartItems[0].subtotal;
    await cart.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Cart has been updated",
        }
    })
}

const checkout = async (req, res) => {

    let cart = await db.Cart.findOne({
        where: {
            userId: req.user.id
        }
    });

    if (!cart) {
        return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send({
            status: 'error',
            statuscode: StatusCodes.UNPROCESSABLE_ENTITY,
            data: {
                result: "There is no active cart to checkout",
            }
        })
    }

    const cartItems = await db.CartItem.findAll({
        where: {
            cartId: cart.id,
        },
        include: [
            {
                as: 'product',
                model: db.Product,
                attributes: ['id', 'name', 'imageUrl', 'description', 'price', 'quantity', 'dateAdded', 'updatedAt']
            }
        ]
    })

    if (!cartItems.length) {
        return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send({
            status: 'error',
            statuscode: StatusCodes.UNPROCESSABLE_ENTITY,
            data: {
                result: "Please add items in cart to checkout",
            }
        })
    }
    let orderItems = [];
    for (let item of cartItems) {
        if (item.product.quantity < item.quantity) {
            return res.status(StatusCodes.UNPROCESSABLE_ENTITY).send({
                status: 'error',
                statuscode: StatusCodes.UNPROCESSABLE_ENTITY,
                data: {
                    result: "Product has not enough quantity",
                }
            })
        }
        orderItems.push({
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            productId: item.productId,
        })
    }

    const pastItemsQuantity = await db.sequelize.query('select sum(OrderItems.quantity) as qty from OrderItems join Orders on Orders.id = OrderItems.orderId where Orders.userId = :userId', {
        replacements: {userId: req.user.id},
        type: QueryTypes.SELECT
    });

    const membership = await db.Membership.findOne({
        where: {
            minItems: {
                [Op.lte]: pastItemsQuantity[0].qty || 0,
            }
        },
        order: [['minItems', 'DESC']]
    })
    let orderNo = generateOrderId();
    while (await db.Order.findOne({
        where: {
            orderNo
        }
    })) {
        orderNo = generateOrderId();
    }
    const discount = (cart.subtotal * (membership.discountPercentage / 100)).toFixed(2)
    const order = db.Order.build({
        orderNo,
        email: req.user.email,
        phone: req.user.telephoneNumber,
        address: req.user.address,
        membershipStatus: membership.name,
        subtotal: cart.subtotal,
        membershipDiscount: discount,
        membershipDiscountPercentage: membership.discountPercentage,
        total: cart.subtotal - discount,
        userId: req.user.id,
        membershipId: membership.id,
    })
    await order.save();
    for (let orderItem of orderItems) {
        orderItem.orderId = order.id;
        const product = await db.Product.findOne(
            {
                where: {
                    id: orderItem.productId,
                },
            },
        );
        await product.decrement('quantity', {by: orderItem.quantity})
    }

    await db.OrderItem.bulkCreate(orderItems)

    await db.CartItem.destroy({
        where: {
            cartId: cart.id,
        },
        force: true
    })

    await cart.destroy();
    await db.User.update({
        membershipId: membership.id
    }, {
        where: {
            id: req.user.id,
        }
    })

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: `Order has been created with order no ${orderNo}`,
        }
    })
}

const remove = async (req, res) => {
    const schema = Joi.object({
        productId: Joi.number().required(),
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

    const product = await db.Product.findOne({where: {id: validatedBody.productId}, raw: true});
    if (!product) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'error',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "Product not found",
            }
        })
    }

    let cart = await db.Cart.findOne({where: {userId: req.user.id}});

    const cartItem = await db.CartItem.findOne({
        where: {
            cartId: cart.id,
            productId: product.id,
        }
    })
    if (!cartItem) {
        return res.status(StatusCodes.NOT_FOUND).send({
            status: 'error',
            statuscode: StatusCodes.NOT_FOUND,
            data: {
                result: "Item not found",
            }
        })
    }
    await cartItem.destroy();

    const aggregateCartItems = await db.sequelize.query('select sum(CartItems.quantity * CartItems.unitPrice) as subtotal from CartItems where cartId = :cartId and deletedAt is null', {
        replacements: {cartId: cart.id},
        type: QueryTypes.SELECT
    });
    console.log(aggregateCartItems);
    cart.subtotal = aggregateCartItems[0].subtotal;
    cart.total = aggregateCartItems[0].subtotal;
    await cart.save();

    return res.status(StatusCodes.OK).send({
        status: 'success',
        statuscode: StatusCodes.OK,
        data: {
            result: "Product has been removed",
        }
    })
}


module.exports = {
    addToCart,
    cartDetails,
    updateCart,
    checkout,
    remove
}
