module.exports = (sequelize, Sequelize) => {
    const CartItem = sequelize.define(
        'CartItem',
        {
            quantity: {
                type: Sequelize.DataTypes.INTEGER,
                defaultValue: 1,
            },
            unitPrice: {
                type: Sequelize.DataTypes.DOUBLE,
                defaultValue: 0,
            },
        },
        {
            paranoid: true,
            timestamps: true,
        }
    );
    CartItem.associate = function (models) {
        CartItem.belongsTo(models.Product, {foreignKey: {allowNull: false}, as: 'product'});
        CartItem.belongsTo(models.Cart, {foreignKey: {allowNull: false}, as: 'cart'});
    };
    return CartItem;
};

