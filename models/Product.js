module.exports = (sequelize, Sequelize) => {
    const Product = sequelize.define(
        'Product',
        {
            name: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            imageUrl: {
                type: Sequelize.DataTypes.TEXT,
                allowNull: true,
            },
            description: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            price: {
                type: Sequelize.DataTypes.DOUBLE,
                allowNull: false,
                defaultValue: 0.0
            },
            quantity: {
                type: Sequelize.DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0
            },
            dateAdded: {
                type: Sequelize.DataTypes.DATE,
                allowNull: false,
                defaultValue: Sequelize.NOW
            }
        },
        {
            paranoid: true,
            timestamps: true,
        }
    );
    Product.associate = function (models) {
        Product.belongsTo(models.Category, {foreignKey: {allowNull: false}, as: 'category'});
        Product.belongsTo(models.Brand, {foreignKey: {allowNull: false}, as: 'brand'});
    };
    return Product;
};

