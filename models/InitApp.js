module.exports = (sequelize, Sequelize) => {
    const InitApp = sequelize.define(
        'InitApp',
        {
            init: {
                type: Sequelize.DataTypes.BOOLEAN,
                defaultValue: false,
            },
        },
        {
            timestamps: true,
        }
    );
    return InitApp;
};

