'use strict';

const db = require('../models');
const { handleAcademicError, pickFields } = require('./academicControllerHelpers');
const Registration = db.Registration;
const registrationFields = ['studentId', 'courseId', 'academicYear', 'semester', 'status', 'grade'];

const registrationIncludes = [
  { model: db.Student, as: 'student' },
  { model: db.Course, as: 'course' }
];

exports.listRegistrations = async (req, res) => {
  try {
    const where = {};
    if (req.query.studentId) where.studentId = req.query.studentId;
    if (req.query.courseId) where.courseId = req.query.courseId;
    if (req.query.academicYear) where.academicYear = req.query.academicYear;
    if (req.query.semester) where.semester = req.query.semester;

    const registrations = await Registration.findAll({
      where,
      include: registrationIncludes,
      order: [['createdAt', 'DESC']]
    });
    return res.status(200).json({ status: 'success', data: registrations });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.getRegistration = async (req, res) => {
  try {
    const registration = await Registration.findByPk(req.params.id, { include: registrationIncludes });
    if (!registration) {
      return res.status(404).json({ status: 'error', msg: 'Registration not found.' });
    }
    return res.status(200).json({ status: 'success', data: registration });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.createRegistration = async (req, res) => {
  try {
    const registration = await Registration.create(pickFields(req.body, registrationFields));
    await registration.reload({ include: registrationIncludes });
    return res.status(201).json({
      status: 'success',
      msg: 'Registration created successfully.',
      data: registration
    });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.updateRegistration = async (req, res) => {
  try {
    const registration = await Registration.findByPk(req.params.id);
    if (!registration) {
      return res.status(404).json({ status: 'error', msg: 'Registration not found.' });
    }
    await registration.update(pickFields(req.body, registrationFields));
    await registration.reload({ include: registrationIncludes });
    return res.status(200).json({
      status: 'success',
      msg: 'Registration updated successfully.',
      data: registration
    });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.deleteRegistration = async (req, res) => {
  try {
    const registration = await Registration.findByPk(req.params.id);
    if (!registration) {
      return res.status(404).json({ status: 'error', msg: 'Registration not found.' });
    }
    await registration.destroy();
    return res.status(200).json({ status: 'success', msg: 'Registration deleted successfully.' });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};
