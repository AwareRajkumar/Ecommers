module.exports = (sequelize, Sequelize) => {
    const OrderItem = sequelize.define(
        'OrderItem',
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
            timestamps: true,
        }
    );
    OrderItem.associate = function (models) {
        OrderItem.belongsTo(models.Product, {foreignKey: {allowNull: false}, as: 'product'});
        OrderItem.belongsTo(models.Order, {foreignKey: {allowNull: false}, as: 'order'});
    };
    return OrderItem;
};
