module.exports = (sequelize, Sequelize) => {
    const Brand = sequelize.define(
        'Brand',
        {
            name: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
        },
        {
            timestamps: true,
        }
    );
    return Brand;
};

