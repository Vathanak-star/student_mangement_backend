'use strict';

const db = require('../models');
const { handleAcademicError, pickFields } = require('./academicControllerHelpers');
const Student = db.Student;
const studentFields = [
  'studentNumber',
  'firstName',
  'lastName',
  'email',
  'phone',
  'dateOfBirth',
  'gender',
  'address',
  'program',
  'enrollmentDate',
  'status'
];

exports.listStudents = async (req, res) => {
  try {
    const students = await Student.findAll({ order: [['lastName', 'ASC'], ['firstName', 'ASC']] });
    return res.status(200).json({ status: 'success', data: students });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.getStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ status: 'error', msg: 'Student not found.' });
    }
    return res.status(200).json({ status: 'success', data: student });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(pickFields(req.body, studentFields));
    return res.status(201).json({ status: 'success', msg: 'Student created successfully.', data: student });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ status: 'error', msg: 'Student not found.' });
    }
    await student.update(pickFields(req.body, studentFields));
    return res.status(200).json({ status: 'success', msg: 'Student updated successfully.', data: student });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ status: 'error', msg: 'Student not found.' });
    }
    await student.destroy();
    return res.status(200).json({ status: 'success', msg: 'Student deleted successfully.' });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};
