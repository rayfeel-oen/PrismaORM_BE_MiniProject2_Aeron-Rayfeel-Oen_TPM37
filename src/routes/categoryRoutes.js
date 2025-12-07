const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/categoryController');

router.get('/categories', ctrl.list);
router.get('/categories/add', ctrl.showAdd);
router.post('/categories/add', ctrl.create);
router.get('/categories/edit/:id', ctrl.showEdit);
router.post('/categories/edit/:id', ctrl.update);
router.post('/categories/delete/:id', ctrl.delete);

module.exports = router;
