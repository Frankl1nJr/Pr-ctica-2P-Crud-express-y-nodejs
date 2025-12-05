'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert('suscriptores', [
      {
        nombre: 'Juan Pérez',
        email: 'juan@example.com',
        fecha_registro: new Date('2025-01-10'),
        createdAt: now,
        updatedAt: now
      },
      {
        nombre: 'María López',
        email: 'maria@example.com',
        fecha_registro: new Date('2025-02-05'),
        createdAt: now,
        updatedAt: now
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('suscriptores', null, {});
  }
};
