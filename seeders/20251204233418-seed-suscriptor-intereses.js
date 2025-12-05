'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert('suscriptor_intereses', [
      { suscriptores_id: 1, intereses_id: 1, createdAt: now, updatedAt: now },
      { suscriptores_id: 1, intereses_id: 4, createdAt: now, updatedAt: now },
      { suscriptores_id: 1, intereses_id: 9, createdAt: now, updatedAt: now },

      { suscriptores_id: 2, intereses_id: 2, createdAt: now, updatedAt: now },
      { suscriptores_id: 2, intereses_id: 3, createdAt: now, updatedAt: now },
      { suscriptores_id: 2, intereses_id: 8, createdAt: now, updatedAt: now }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('suscriptor_intereses', null, {});
  }
};
