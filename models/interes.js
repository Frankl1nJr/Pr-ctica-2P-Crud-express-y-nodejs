'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class interes extends Model {
    static associate(models) {
      interes.belongsToMany(models.suscriptor, {
        through: 'suscriptor_intereses',
        foreignKey: 'intereses_id'
      });
    }
  }
  interes.init({
    descripcion: DataTypes.STRING(100)
  }, {
    sequelize,
    modelName: 'interes',
    tableName: 'intereses'
  });
  return interes;
};
