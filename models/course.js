'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Course extends Model {}

  Course.init({
    courseCode: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    credits: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1
      }
    },
    department: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Course'
  });

  Course.associate = (models) => {
    Course.hasMany(models.Registration, {
      foreignKey: 'courseId',
      as: 'registrations',
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE'
    });
  };

  return Course;
};
