const express = require('express');
const router = express.Router();

const categoryRoutes = require('./categoryRoutes');
const productRoutes = require('./productRoutes');

router.use('/', (req, res, next) => {
  res.locals.baseUrl = '/';
  next();
});

router.get('/', (req, res) => {
  res.render('index');
});

router.use('/', categoryRoutes);
router.use('/', productRoutes);

module.exports = router;
