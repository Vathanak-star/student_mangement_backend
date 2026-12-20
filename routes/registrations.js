'use strict';

const { Router } = require('express');
const {
  listRegistrations,
  getRegistration,
  createRegistration,
  updateRegistration,
  deleteRegistration
} = require('../controllers/registrationController');

const router = Router();

router.get('/', listRegistrations);
router.get('/:id', getRegistration);
router.post('/', createRegistration);
router.put('/:id', updateRegistration);
router.patch('/:id', updateRegistration);
router.delete('/:id', deleteRegistration);

module.exports = router;
