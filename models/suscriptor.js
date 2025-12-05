'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class suscriptor extends Model {
    static associate(models) {
      suscriptor.belongsToMany(models.interes, {
        through: 'suscriptor_intereses',
        foreignKey: 'suscriptores_id'
      });
    }
  }
  suscriptor.init({
    nombre: DataTypes.STRING(100),
    email: DataTypes.STRING(150),
    fecha_registro: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'suscriptor',
    tableName: 'suscriptores'
  });
  return suscriptor;
};
