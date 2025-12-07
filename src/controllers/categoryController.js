const prisma = require('../utils/prismaClient');

exports.list = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({ orderBy: { id: 'asc' } });
    // render web view if HTML requested
    if (req.accepts('html')) {
      return res.render('categories/list', { categories });
    }
    return res.json(categories);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.showAdd = (req, res) => {
  res.render('categories/add');
};

exports.create = async (req, res) => {
  try {
    const { name } = req.body;
    await prisma.category.create({ data: { name } });
    res.redirect('/categories');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.showEdit = async (req, res) => {
  const id = parseInt(req.params.id);
  const category = await prisma.category.findUnique({ where: { id } });
  res.render('categories/edit', { category });
};

exports.update = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name } = req.body;
    await prisma.category.update({ where: { id }, data: { name } });
    res.redirect('/categories');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.delete = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.category.delete({ where: { id } });
    res.redirect('/categories');
  } catch (err) {
    res.status(400).send(err.message);
  }
};
