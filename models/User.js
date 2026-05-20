module.exports = (sequelize, Sequelize) => {
    const User = sequelize.define(
        'User',
        {
            firstName: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            lastName: {
                type: Sequelize.DataTypes.STRING,

                allowNull: false,
            },
            username: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            email: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            password: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            salt: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            address: {
                type: Sequelize.DataTypes.TEXT,
                allowNull: false,
            },
            telephoneNumber: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            role: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
        },
        {
            timestamps: false,
        }
    );

    User.associate = function (models) {
        User.belongsTo(models.Membership, {foreignKey: {allowNull: false}, as: 'membership'});
    };

    return User;
};
