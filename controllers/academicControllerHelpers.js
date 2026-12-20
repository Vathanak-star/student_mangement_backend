'use strict';

exports.handleAcademicError = (res, error) => {
  console.error(error);

  const status = error.name === 'SequelizeValidationError' ? 400
    : error.name === 'SequelizeUniqueConstraintError' ? 409
      : error.name === 'SequelizeForeignKeyConstraintError' ? 409
        : 500;

  return res.status(status).json({
    status: 'error',
    msg: status === 500 ? 'Internal server error.' : error.message,
    errors: error.errors?.map(({ message, path }) => ({ field: path, message })) || error.message
  });
};

exports.pickFields = (source, fields) => {
  const values = source || {};
  return Object.fromEntries(
    fields
      .filter((field) => values[field] !== undefined)
      .map((field) => [field, values[field]])
  );
};
