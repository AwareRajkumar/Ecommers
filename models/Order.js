const {orderStatuses} = require("../consts");
module.exports = (sequelize, Sequelize) => {
    const Order = sequelize.define(
        'Order',
        {
            orderNo: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            email:{
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            phone:{
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            address:{
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            status: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
                defaultValue: orderStatuses.IN_PROGRESS
            },
            membershipStatus: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            subtotal: {
                type: Sequelize.DataTypes.DOUBLE,
                allowNull: false,
                defaultValue: 0.0
            },
            membershipDiscountPercentage: {
                type: Sequelize.DataTypes.DOUBLE,
                allowNull: false,
                defaultValue: 0.0
            },
            membershipDiscount: {
                type: Sequelize.DataTypes.DOUBLE,
                allowNull: false,
                defaultValue: 0.0
            },
            total: {
                type: Sequelize.DataTypes.DOUBLE,
                allowNull: false,
                defaultValue: 0.0
            },

        },
        {
            timestamps: true,
        }
    );
    Order.associate = function (models) {
        Order.belongsTo(models.User, {foreignKey: {allowNull: false}, as: 'user'});
        Order.belongsTo(models.Membership, {foreignKey: {allowNull: false}, as: 'membership'});
    };
    return Order;
};

