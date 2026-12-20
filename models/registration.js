'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Registration extends Model {}

  Registration.init({
    studentId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    courseId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    academicYear: {
      type: DataTypes.STRING,
      allowNull: false
    },
    semester: {
      type: DataTypes.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'enrolled',
      validate: {
        isIn: [['enrolled', 'completed', 'withdrawn']]
      }
    },
    grade: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Registration'
  });

  Registration.associate = (models) => {
    Registration.belongsTo(models.Student, {
      foreignKey: 'studentId',
      as: 'student'
    });
    Registration.belongsTo(models.Course, {
      foreignKey: 'courseId',
      as: 'course'
    });
  };

  return Registration;
};
