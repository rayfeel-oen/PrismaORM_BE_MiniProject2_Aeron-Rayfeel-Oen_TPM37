const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');
const { upload } = require('../middlewares/upload');

router.get('/products', ctrl.list);
router.get('/products/add', ctrl.showAdd);
router.post('/products/add', upload.single('image'), ctrl.create);
router.get('/products/edit/:id', ctrl.showEdit);
router.post('/products/edit/:id', upload.single('image'), ctrl.update);
router.post('/products/delete/:id', ctrl.delete);

module.exports = router;
