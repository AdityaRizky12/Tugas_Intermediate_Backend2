const express = require('express');
const router = express.Router();
const courseController = require('../controller/courseController');

router.get('/', courseController.getAll);          // GET all
router.get('/:id', courseController.getById);     // GET by id
router.post('/', courseController.create);        // POST create
router.put('/:id', courseController.update);      // PUT update
router.delete('/:id', courseController.remove);   // DELETE

module.exports = router;
