'use strict';

const db = require('../models');
const { handleAcademicError, pickFields } = require('./academicControllerHelpers');
const Course = db.Course;
const courseFields = ['courseCode', 'title', 'description', 'credits', 'department'];

exports.listCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({ order: [['courseCode', 'ASC']] });
    return res.status(200).json({ status: 'success', data: courses });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) {
      return res.status(404).json({ status: 'error', msg: 'Course not found.' });
    }
    return res.status(200).json({ status: 'success', data: course });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create(pickFields(req.body, courseFields));
    return res.status(201).json({ status: 'success', msg: 'Course created successfully.', data: course });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) {
      return res.status(404).json({ status: 'error', msg: 'Course not found.' });
    }
    await course.update(pickFields(req.body, courseFields));
    return res.status(200).json({ status: 'success', msg: 'Course updated successfully.', data: course });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) {
      return res.status(404).json({ status: 'error', msg: 'Course not found.' });
    }
    await course.destroy();
    return res.status(200).json({ status: 'success', msg: 'Course deleted successfully.' });
  } catch (error) {
    return handleAcademicError(res, error);
  }
};
