'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('suscriptor_intereses', {
      intereses_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'intereses',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      suscriptores_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'suscriptores',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('suscriptor_intereses');
  }
};
