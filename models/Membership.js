module.exports = (sequelize, Sequelize) => {
    const Membership = sequelize.define(
        'Membership',
        {
            name: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            minItems: {
                type: Sequelize.DataTypes.INTEGER,
                allowNull: true,
            },
            discountPercentage: {
                type: Sequelize.DataTypes.FLOAT,
                defaultValue: 0.0,
            },
        },
        {
            timestamps: true,
        }
    );
    return Membership;
};

