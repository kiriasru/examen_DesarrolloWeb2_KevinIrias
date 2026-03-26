const sequelize = require('../bd/conexion');
const { DataTypes } = require('sequelize');

const Product = sequelize.define('product', {

    partNumber: {
        type: DataTypes.STRING,
    },
    productType: {
        type: DataTypes.STRING,
    },
    categoryCode: {
        type: DataTypes.STRING,
    },
    brandCode: {
        type: DataTypes.STRING,
    },
    familyCode: {
        type: DataTypes.STRING,
    },
    lineCode: {
        type: DataTypes.STRING,
        field: 'line_code',
    },
    productSegmentCode: {
        type: DataTypes.STRING,
    },
    status: {
        type: DataTypes.STRING,
    },
    value: {
        type: DataTypes.DOUBLE,
    },
    valueCurrency: {
        type: DataTypes.STRING,
    },
    defaultQuantityUnits: {
        type: DataTypes.STRING,
    },
    name: {
        type: DataTypes.STRING,
    },
    description: {
        type: DataTypes.TEXT,
    },
    plannerCode: {
        type: DataTypes.STRING,
    },
    sourceLink: {
        type: DataTypes.TEXT,
    },

},{
    tableName: 'product',
    timestamps: false,
});

module.exports = Product;