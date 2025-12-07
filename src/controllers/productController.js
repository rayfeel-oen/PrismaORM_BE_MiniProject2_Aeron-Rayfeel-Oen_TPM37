const prisma = require('../utils/prismaClient');
const path = require('path');
const fs = require('fs');
const { uploadDir } = require('../middlewares/upload');

exports.list = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' }
    });
    if (req.accepts('html')) {
      const categories = await prisma.category.findMany({ orderBy: { id: 'asc' }});
      return res.render('products/list', { products, categories });
    }
    return res.json(products);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.showAdd = async (req, res) => {
  const categories = await prisma.category.findMany();
  res.render('products/add', { categories });
};

exports.create = async (req, res) => {
  try {
    const { name, description, price, categoryId } = req.body;
    let image = null;
    if (req.file) image = req.file.filename;
    await prisma.product.create({
      data: {
        name, description, price: parseFloat(price), categoryId: parseInt(categoryId), image
      }
    });
    res.redirect('/products');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.showEdit = async (req, res) => {
  const id = parseInt(req.params.id);
  const product = await prisma.product.findUnique({ where: { id }, include: { category: true }});
  const categories = await prisma.category.findMany();
  res.render('products/edit', { product, categories });
};

exports.update = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, description, price, categoryId } = req.body;
    const existing = await prisma.product.findUnique({ where: { id } });
    let image = existing.image;
    if (req.file) {
      if (image) {
        const p = path.join(uploadDir, image);
        if (fs.existsSync(p)) fs.unlinkSync(p);
      }
      image = req.file.filename;
    }
    await prisma.product.update({
      where: { id },
      data: { name, description, price: parseFloat(price), categoryId: parseInt(categoryId), image }
    });
    res.redirect('/products');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

exports.delete = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const existing = await prisma.product.findUnique({ where: { id } });
    if (existing && existing.image) {
      const p = path.join(uploadDir, existing.image);
      if (fs.existsSync(p)) fs.unlinkSync(p);
    }
    await prisma.product.delete({ where: { id } });
    res.redirect('/products');
  } catch (err) {
    res.status(400).send(err.message);
  }
};
