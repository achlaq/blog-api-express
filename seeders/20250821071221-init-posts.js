'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

    await queryInterface.bulkInsert('Posts', [
      {
        title: 'Welcome to Mo',
        description: "bla",
        deletedAt: null,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Welcome to Bi',
        description: "bla bla",
        deletedAt: null,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Welcome to Le',
        description: "bla bla bla",
        deletedAt: null,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Posts', null, {});
  }
};
