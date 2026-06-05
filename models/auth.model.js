const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Auth = sequelize.define("Auth", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    email: {
        type: DataTypes.STRING,
        AllowNull: false,
        unique: true  
    },
    password: {
        type: DataTypes.STRING,
        AllowNull: false
    },
     name: {
        type: DataTypes.STRING,
        AllowNull: false
    },

},
    {
        timestamps: true,
    }
);

module.exports = Auth;