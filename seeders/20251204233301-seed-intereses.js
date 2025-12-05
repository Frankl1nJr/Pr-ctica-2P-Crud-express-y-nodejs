'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert('intereses', [
      { descripcion: 'Tecnología',                createdAt: now, updatedAt: now },
      { descripcion: 'Ciberseguridad',            createdAt: now, updatedAt: now },
      { descripcion: 'Desarrollo de Software',    createdAt: now, updatedAt: now },
      { descripcion: 'Inteligencia Artificial',   createdAt: now, updatedAt: now },
      { descripcion: 'Ciencia de Datos',          createdAt: now, updatedAt: now },
      { descripcion: 'Blockchain',                createdAt: now, updatedAt: now },
      { descripcion: 'Internet de las Cosas (IoT)', createdAt: now, updatedAt: now },
      { descripcion: 'Marketing Digital',         createdAt: now, updatedAt: now },
      { descripcion: 'Videojuegos',               createdAt: now, updatedAt: now },
      { descripcion: 'Finanzas y Criptomonedas',  createdAt: now, updatedAt: now }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('intereses', null, {});
  }
};
