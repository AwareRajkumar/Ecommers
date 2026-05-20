module.exports = (sequelize, Sequelize) => {
    const Cart = sequelize.define(
        'Cart',
        {
            subtotal: {
                type: Sequelize.DataTypes.DOUBLE,
                defaultValue: 0,
            },
            discount: {
                type: Sequelize.DataTypes.DOUBLE,
                defaultValue: 0,
            },
            total: {
                type: Sequelize.DataTypes.DOUBLE,
                defaultValue: 0,

            },
        },
        {
            timestamps: true,
        }
    );
    Cart.associate = function (models) {
        Cart.belongsTo(models.User, {foreignKey: {allowNull: false}, as: 'user'});
    };
    return Cart;
};

